"use client";

import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  EDUCATION_LEVELS,
  getEducationLevel,
  getSubject,
  getSubjectsForLevel,
  type EducationLevelId,
} from "@/lib/education";
import { supabase } from "@/lib/supabase";

type StudyTask = {
  id: string;
  title: string;
  is_done: boolean;
  created_at: string;
  education_level: string | null;
  subject: string | null;
};

type Feedback = {
  kind: "success" | "error";
  text: string;
} | null;

type TasksStatus = "idle" | "loading" | "loaded" | "error";

const TITLE_LIMIT = 200;
const TASK_COLUMNS =
  "id,title,is_done,created_at,education_level,subject";
const REQUEST_TIMEOUT_MS = 15000;

async function fetchOwnTasks(userId: string): Promise<StudyTask[]> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const { data, error } = await supabase
      .from("study_tasks")
      .select(TASK_COLUMNS)
      .eq("owner_id", userId)
      .order("created_at", { ascending: false })
      .abortSignal(controller.signal);

    if (error) {
      throw new Error("Unable to load tasks.");
    }

    return (data ?? []) as StudyTask[];
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export default function StudyPlanner() {
  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [tasksStatus, setTasksStatus] = useState<TasksStatus>("idle");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [adding, setAdding] = useState(false);
  const [busyTaskId, setBusyTaskId] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [taskLevel, setTaskLevel] = useState<EducationLevelId | "">("");
  const [taskSubject, setTaskSubject] = useState("");
  const [levelFilter, setLevelFilter] = useState<EducationLevelId | "all">(
    "all",
  );
  const currentUserId = useRef<string | null>(null);
  const tasksLoading =
    Boolean(user) && (tasksStatus === "idle" || tasksStatus === "loading");

  useEffect(() => {
    let active = true;

    function applySessionUser(nextUser: User | null) {
      const nextUserId = nextUser?.id ?? null;

      if (currentUserId.current === nextUserId) {
        return;
      }

      currentUserId.current = nextUserId;
      setUser(nextUser);
      setTasks([]);
      setTasksStatus("idle");
      setLoadError(null);
      setFeedback(null);
      setTaskLevel("");
      setTaskSubject("");
      setLevelFilter("all");
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) {
        return;
      }

      applySessionUser(session?.user ?? null);
      setAuthChecking(false);
    });

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) {
          return;
        }

        applySessionUser(data.session?.user ?? null);
        setAuthChecking(false);
      })
      .catch(() => {
        if (active) {
          setAuthChecking(false);
        }
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user) {
      return;
    }

    const userId = user.id;
    let cancelled = false;

    async function loadTasks() {
      try {
        const savedTasks = await fetchOwnTasks(userId);
        if (!cancelled) {
          setTasks(savedTasks);
          setLoadError(null);
          setTasksStatus("loaded");
        }
      } catch {
        if (!cancelled) {
          setTasks([]);
          setLoadError(
            "We could not load your tasks. Check your connection and try again.",
          );
          setTasksStatus("error");
        }
      }
    }

    void loadTasks();

    return () => {
      cancelled = true;
    };
  }, [user]);

  async function retryLoad() {
    if (!user || tasksLoading) {
      return;
    }

    setTasksStatus("loading");
    setLoadError(null);

    try {
      const savedTasks = await fetchOwnTasks(user.id);
      setTasks(savedTasks);
      setTasksStatus("loaded");
    } catch {
      setTasks([]);
      setLoadError(
        "We could not load your tasks. Check your connection and try again.",
      );
      setTasksStatus("error");
    }
  }

  async function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user || adding) {
      return;
    }

    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setFeedback({
        kind: "error",
        text: "Enter a task before adding it to your planner.",
      });
      return;
    }

    if (cleanTitle.length > TITLE_LIMIT) {
      setFeedback({
        kind: "error",
        text: `Keep each task title to ${TITLE_LIMIT} characters or fewer.`,
      });
      return;
    }

    const selectedLevel = getEducationLevel(taskLevel);
    if (!selectedLevel) {
      setFeedback({
        kind: "error",
        text: "Choose an education level for this task.",
      });
      return;
    }

    const selectedSubject = taskSubject ? getSubject(taskSubject) : undefined;
    if (
      taskSubject &&
      (!selectedSubject || !selectedSubject.levels.includes(selectedLevel.id))
    ) {
      setFeedback({
        kind: "error",
        text: "Choose a subject that belongs to the selected education level.",
      });
      return;
    }

    setAdding(true);
    setFeedback(null);

    try {
      const { data, error } = await supabase
        .from("study_tasks")
        .insert({
          owner_id: user.id,
          title: cleanTitle,
          education_level: selectedLevel.id,
          subject: selectedSubject?.id ?? null,
        })
        .select(TASK_COLUMNS)
        .single();

      if (error || !data) {
        setFeedback({
          kind: "error",
          text: "Your task was not added. Please try again.",
        });
        return;
      }

      setTasks((currentTasks) => [data as StudyTask, ...currentTasks]);
      setTitle("");
      setFeedback({
        kind: "success",
        text: "Task added to your private planner.",
      });
    } catch {
      setFeedback({
        kind: "error",
        text: "Your task was not added. Check your connection and try again.",
      });
    } finally {
      setAdding(false);
    }
  }

  async function handleToggleTask(task: StudyTask) {
    if (!user || busyTaskId) {
      return;
    }

    const nextDone = !task.is_done;
    setBusyTaskId(task.id);
    setFeedback(null);

    try {
      const { data, error } = await supabase
        .from("study_tasks")
        .update({ is_done: nextDone })
        .eq("id", task.id)
        .eq("owner_id", user.id)
        .select(TASK_COLUMNS)
        .single();

      if (error || !data) {
        setFeedback({
          kind: "error",
          text: "That change was not saved. Your task is still unchanged.",
        });
        return;
      }

      const savedTask = data as StudyTask;
      setTasks((currentTasks) =>
        currentTasks.map((currentTask) =>
          currentTask.id === savedTask.id ? savedTask : currentTask,
        ),
      );
      setFeedback({
        kind: "success",
        text: savedTask.is_done
          ? "Task marked complete and saved."
          : "Task marked as not complete and saved.",
      });
    } catch {
      setFeedback({
        kind: "error",
        text: "That change was not saved. Check your connection and try again.",
      });
    } finally {
      setBusyTaskId(null);
    }
  }

  async function handleDeleteTask(task: StudyTask) {
    if (!user || busyTaskId) {
      return;
    }

    setBusyTaskId(task.id);
    setFeedback(null);

    try {
      const { data, error } = await supabase
        .from("study_tasks")
        .delete()
        .eq("id", task.id)
        .eq("owner_id", user.id)
        .select("id")
        .single();

      if (error || !data) {
        setFeedback({
          kind: "error",
          text: "That task was not deleted. Please try again.",
        });
        return;
      }

      setTasks((currentTasks) =>
        currentTasks.filter((currentTask) => currentTask.id !== task.id),
      );
      setFeedback({
        kind: "success",
        text: "Task deleted.",
      });
    } catch {
      setFeedback({
        kind: "error",
        text: "That task was not deleted. Check your connection and try again.",
      });
    } finally {
      setBusyTaskId(null);
    }
  }

  async function handleSignOut() {
    if (signingOut) {
      return;
    }

    setSigningOut(true);
    setFeedback(null);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        setFeedback({
          kind: "error",
          text: "We could not sign you out. Please try again.",
        });
      }
    } catch {
      setFeedback({
        kind: "error",
        text: "We could not sign you out. Check your connection and try again.",
      });
    } finally {
      setSigningOut(false);
    }
  }

  const availableSubjects = taskLevel
    ? getSubjectsForLevel(taskLevel)
    : [];
  const visibleTasks =
    levelFilter === "all"
      ? tasks
      : tasks.filter((task) => task.education_level === levelFilter);
  const completedCount = visibleTasks.filter((task) => task.is_done).length;

  return (
    <main className="min-h-screen text-white p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">
              📅 Study Planner
            </h1>
            <p className="mt-3 text-gray-300">
              Plan your study tasks and keep them private to your account.
            </p>
          </div>

          {user && (
            <div className="flex flex-col items-start sm:items-end gap-2">
              <p className="text-sm text-gray-400 break-all">
                Signed in as <span className="text-gray-200">{user.email}</span>
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold hover:border-cyan-400 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-60"
              >
                {signingOut ? "Signing out..." : "Sign out"}
              </button>
            </div>
          )}
        </div>

        {authChecking ? (
          <div
            role="status"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-300"
          >
            Checking your account...
          </div>
        ) : !user ? (
          <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold mb-3">
              Sign in to use your planner
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Your study tasks belong to your account. Sign in or create an
              account to add tasks, track what you have completed, and return
              to them later.
            </p>
            <Link
              href="/login"
              className="inline-block rounded-2xl bg-cyan-500 px-6 py-3 font-bold text-black transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-black"
            >
              Sign in or create an account
            </Link>
          </section>
        ) : (
          <div className="space-y-6">
            <div
              role={feedback?.kind === "error" ? "alert" : "status"}
              aria-live="polite"
            >
              {feedback && (
                <p
                  className={`rounded-2xl border px-4 py-3 ${
                    feedback.kind === "error"
                      ? "border-red-400/40 bg-red-500/10 text-red-100"
                      : "border-cyan-400/40 bg-cyan-500/10 text-cyan-100"
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </div>

            {tasksLoading ? (
              <div
                role="status"
                className="rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-300"
              >
                Loading your private tasks...
              </div>
            ) : loadError ? (
              <div
                role="alert"
                className="rounded-3xl border border-red-400/40 bg-red-500/10 p-8"
              >
                <h2 className="text-2xl font-bold mb-3">
                  Your tasks could not be loaded
                </h2>
                <p className="text-red-100 mb-6">{loadError}</p>
                <button
                  type="button"
                  onClick={retryLoad}
                  className="rounded-2xl bg-cyan-500 px-6 py-3 font-bold text-black transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-black"
                >
                  Try again
                </button>
              </div>
            ) : (
              <>
                <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">
                    Add a study task
                  </h2>
                  <p className="text-gray-400 mb-6">
                    Keep it specific and small enough to finish in one study
                    session.
                  </p>

                  <form onSubmit={handleAddTask} className="space-y-5">
                    <div>
                      <label
                        htmlFor="new-task-title"
                        className="mb-2 block font-semibold"
                      >
                        New task
                      </label>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          id="new-task-title"
                          name="task-title"
                          type="text"
                          value={title}
                          onChange={(event) => setTitle(event.target.value)}
                          maxLength={TITLE_LIMIT}
                          disabled={adding}
                          placeholder="Example: Revise Biology - Respiration"
                          className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 disabled:opacity-60"
                        />
                        <button
                          type="submit"
                          disabled={adding}
                          className="rounded-2xl bg-cyan-500 px-6 py-3 font-bold text-black transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-black disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {adding ? "Adding task..." : "Add task"}
                        </button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="task-level"
                          className="mb-2 block font-semibold"
                        >
                          Education level{" "}
                          <span className="text-cyan-300">(required)</span>
                        </label>
                        <select
                          id="task-level"
                          name="education-level"
                          value={taskLevel}
                          onChange={(event) => {
                            setTaskLevel(
                              event.target.value as EducationLevelId | "",
                            );
                            setTaskSubject("");
                          }}
                          disabled={adding}
                          required
                          className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 disabled:opacity-60"
                        >
                          <option value="">Select education level</option>
                          {EDUCATION_LEVELS.map((level) => (
                            <option key={level.id} value={level.id}>
                              {level.label}
                            </option>
                          ))}
                        </select>
                        {taskLevel && (
                          <p className="mt-2 text-sm text-gray-400">
                            {getEducationLevel(taskLevel)?.description}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="task-subject"
                          className="mb-2 block font-semibold"
                        >
                          Subject{" "}
                          <span className="text-gray-400">(optional)</span>
                        </label>
                        <select
                          id="task-subject"
                          name="subject"
                          value={taskSubject}
                          onChange={(event) =>
                            setTaskSubject(event.target.value)
                          }
                          disabled={adding || !taskLevel}
                          className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 disabled:opacity-60"
                        >
                          <option value="">General / not subject-specific</option>
                          {availableSubjects.map((subject) => (
                            <option key={subject.id} value={subject.id}>
                              {subject.label}
                            </option>
                          ))}
                        </select>
                        <p className="mt-2 text-sm text-gray-400">
                          {taskLevel
                            ? "Subjects shown are starter options for this level."
                            : "Choose a level to see relevant starter subjects."}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-400">
                      Our education levels and subject lists are a starter
                      planning taxonomy, not an official curriculum mapping.
                    </p>
                  </form>
                </section>

                <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-6">
                    <h2 className="text-2xl md:text-3xl font-bold">
                      Your Study Tasks
                    </h2>
                    {tasks.length > 0 && (
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:gap-4">
                        <div>
                          <label
                            htmlFor="task-level-filter"
                            className="mb-2 block text-sm font-semibold text-gray-200"
                          >
                            Show tasks for
                          </label>
                          <select
                            id="task-level-filter"
                            value={levelFilter}
                            onChange={(event) =>
                              setLevelFilter(
                                event.target.value as EducationLevelId | "all",
                              )
                            }
                            className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                          >
                            <option value="all">All education levels</option>
                            {EDUCATION_LEVELS.map((level) => (
                              <option key={level.id} value={level.id}>
                                {level.shortLabel}
                              </option>
                            ))}
                          </select>
                        </div>
                        <p className="text-sm text-gray-400 sm:pb-2">
                          {completedCount} of {visibleTasks.length} shown{" "}
                          {visibleTasks.length === 1 ? "task" : "tasks"} complete
                        </p>
                      </div>
                    )}
                  </div>

                  {tasks.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-white/15 bg-black/20 p-6 text-gray-300">
                      No study tasks yet. Add your first task above. It will
                      stay here after you reload.
                    </p>
                  ) : visibleTasks.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-white/15 bg-black/20 p-6 text-gray-300">
                      No tasks tagged for{" "}
                      {getEducationLevel(levelFilter)?.label ??
                        "this education level"}{" "}
                      yet. Add one above or choose another filter.
                    </p>
                  ) : (
                    <ul className="space-y-4">
                      {visibleTasks.map((task) => {
                        const isBusy = busyTaskId === task.id;
                        const checkboxId = `task-checkbox-${task.id}`;
                        const level = getEducationLevel(task.education_level);
                        const subject = getSubject(task.subject);

                        return (
                          <li
                            key={task.id}
                            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/10 bg-black/20 p-4"
                          >
                            <div className="flex items-start gap-4 min-w-0">
                              <input
                                id={checkboxId}
                                type="checkbox"
                                checked={task.is_done}
                                onChange={() => handleToggleTask(task)}
                                disabled={busyTaskId !== null}
                                aria-label={`Mark "${task.title}" as ${
                                  task.is_done ? "not complete" : "complete"
                                }`}
                                className="mt-1 h-5 w-5 shrink-0 accent-cyan-500 disabled:opacity-60"
                              />
                              <div className="min-w-0">
                                <label
                                  htmlFor={checkboxId}
                                  className={`break-words leading-relaxed ${
                                    task.is_done
                                      ? "line-through text-gray-400"
                                      : "text-white"
                                  }`}
                                >
                                  {task.title}
                                </label>
                                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-gray-300">
                                    {level
                                      ? level.label
                                      : "General task (no level set)"}
                                  </span>
                                  {subject && (
                                    <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-cyan-200">
                                      {subject.label}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                              {isBusy && (
                                <span className="text-sm text-cyan-300">
                                  Saving...
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteTask(task)}
                                disabled={busyTaskId !== null}
                                aria-label={`Delete task: ${task.title}`}
                                className="rounded-xl border border-red-400/30 px-4 py-2 text-sm font-semibold text-red-200 transition hover:border-red-300 hover:bg-red-500/10 focus:outline-none focus:ring-2 focus:ring-red-300 disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                Delete
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
