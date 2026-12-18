"use client";

import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  calculateCreditWeightedStanding,
  calculateModuleStanding,
  roundTo,
} from "@/lib/grade-calculations";
import { TERTIARY_INSTITUTIONS } from "@/lib/tertiary-institutions";
import { supabase } from "@/lib/supabase";

type ModuleRow = {
  id: string;
  institution_id: string;
  programme_name: string;
  study_year: number;
  module_code: string | null;
  module_title: string;
  credits: number;
  created_at: string;
};

type AssessmentRow = {
  id: string;
  module_id: string;
  name: string;
  category: string;
  score: number;
  max_score: number;
  weight_percent: number;
  created_at: string;
};

type Feedback = { kind: "success" | "error"; text: string } | null;
type LoadStatus = "idle" | "loading" | "loaded" | "error";

type AssessmentInput = {
  name: string;
  category: string;
  score: number;
  maxScore: number;
  weightPercent: number;
};

const MODULE_COLUMNS =
  "id,institution_id,programme_name,study_year,module_code,module_title,credits,created_at";
const ASSESSMENT_COLUMNS =
  "id,module_id,name,category,score,max_score,weight_percent,created_at";
const ASSESSMENT_CATEGORIES = [
  "Assignment",
  "Quiz",
  "Test",
  "Exam",
  "Project",
  "Practical",
  "Presentation",
  "Other",
];
const REQUEST_TIMEOUT_MS = 15000;

function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits: decimals,
  }).format(Number(value));
}

async function fetchGradebook(userId: string) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  );

  try {
    const [modulesResult, assessmentsResult] = await Promise.all([
      supabase
        .from("tertiary_modules")
        .select(MODULE_COLUMNS)
        .eq("owner_id", userId)
        .order("study_year", { ascending: true })
        .order("created_at", { ascending: true })
        .abortSignal(controller.signal),
      supabase
        .from("tertiary_assessments")
        .select(ASSESSMENT_COLUMNS)
        .eq("owner_id", userId)
        .order("created_at", { ascending: true })
        .abortSignal(controller.signal),
    ]);

    if (modulesResult.error || assessmentsResult.error) {
      throw new Error("Unable to load gradebook.");
    }

    return {
      modules: (modulesResult.data ?? []) as ModuleRow[],
      assessments: (assessmentsResult.data ?? []) as AssessmentRow[],
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function AssessmentForm({
  moduleId,
  existingWeight,
  busy,
  onAdd,
}: {
  moduleId: string;
  existingWeight: number;
  busy: boolean;
  onAdd: (moduleId: string, input: AssessmentInput) => Promise<boolean>;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Assignment");
  const [score, setScore] = useState("");
  const [maxScore, setMaxScore] = useState("100");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || busy) {
      return;
    }

    const cleanName = name.trim();
    const numericScore = Number(score);
    const numericMax = Number(maxScore);
    const numericWeight = Number(weight);

    if (!cleanName || cleanName.length > 100) {
      setError("Enter an assessment name of 1 to 100 characters.");
      return;
    }
    if (!Number.isFinite(numericScore) || numericScore < 0) {
      setError("Enter a valid mark of 0 or more.");
      return;
    }
    if (!Number.isFinite(numericMax) || numericMax <= 0 || numericScore > numericMax) {
      setError("Enter a valid total, with the mark not greater than the total.");
      return;
    }
    if (!Number.isFinite(numericWeight) || numericWeight <= 0 || numericWeight > 100) {
      setError("Enter a weight greater than 0% and no more than 100%.");
      return;
    }
    if (roundTo(existingWeight + numericWeight, 4) > 100) {
      setError(
        `This would exceed 100% for the module. Recorded weighting is already ${formatNumber(existingWeight)}%.`,
      );
      return;
    }

    setError("");
    setSubmitting(true);
    const added = await onAdd(moduleId, {
      name: cleanName,
      category,
      score: roundTo(numericScore, 2),
      maxScore: roundTo(numericMax, 2),
      weightPercent: roundTo(numericWeight, 2),
    });
    setSubmitting(false);

    if (added) {
      setName("");
      setScore("");
      setWeight("");
    }
  }

  const disabled = submitting || busy;

  return (
    <details className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
      <summary className="cursor-pointer font-semibold text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400">
        + Record an assessment mark
      </summary>
      <form onSubmit={handleSubmit} className="mt-5">
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="sm:col-span-2">
            <label htmlFor={`name-${moduleId}`} className="mb-1 block text-sm font-semibold">
              Assessment name
            </label>
            <input
              id={`name-${moduleId}`}
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={100}
              disabled={disabled}
              placeholder="e.g. Assignment 2"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 outline-none focus:border-cyan-400 disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor={`category-${moduleId}`} className="mb-1 block text-sm font-semibold">
              Type
            </label>
            <select
              id={`category-${moduleId}`}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              disabled={disabled}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 outline-none focus:border-cyan-400 disabled:opacity-60"
            >
              {ASSESSMENT_CATEGORIES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`score-${moduleId}`} className="mb-1 block text-sm font-semibold">
              Mark
            </label>
            <input
              id={`score-${moduleId}`}
              type="number"
              min="0"
              step="0.01"
              value={score}
              onChange={(event) => setScore(event.target.value)}
              disabled={disabled}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 outline-none focus:border-cyan-400 disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor={`max-${moduleId}`} className="mb-1 block text-sm font-semibold">
              Out of
            </label>
            <input
              id={`max-${moduleId}`}
              type="number"
              min="0.01"
              step="0.01"
              value={maxScore}
              onChange={(event) => setMaxScore(event.target.value)}
              disabled={disabled}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 outline-none focus:border-cyan-400 disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor={`weight-${moduleId}`} className="mb-1 block text-sm font-semibold">
              Weight %
            </label>
            <input
              id={`weight-${moduleId}`}
              type="number"
              min="0.01"
              max="100"
              step="0.01"
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
              disabled={disabled}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 outline-none focus:border-cyan-400 disabled:opacity-60"
            />
          </div>
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-200">{error}</p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={disabled || existingWeight >= 100}
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-bold text-black hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Saving mark..." : "Add assessment mark"}
          </button>
          <p className="text-sm text-gray-400">
            Recorded module weighting: {formatNumber(existingWeight)}%
          </p>
        </div>
      </form>
    </details>
  );
}

export default function GradeTrackerPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [modules, setModules] = useState<ModuleRow[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRow[]>([]);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("idle");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");
  const [institutionId, setInstitutionId] = useState("");
  const [programmeName, setProgrammeName] = useState("");
  const [studyYear, setStudyYear] = useState("1");
  const [moduleCode, setModuleCode] = useState("");
  const [moduleTitle, setModuleTitle] = useState("");
  const [credits, setCredits] = useState("");
  const [addingModule, setAddingModule] = useState(false);
  const currentUserId = useRef<string | null>(null);
  const loading =
    Boolean(user) && (loadStatus === "idle" || loadStatus === "loading");

  useEffect(() => {
    let active = true;

    function applySessionUser(nextUser: User | null) {
      const nextId = nextUser?.id ?? null;
      if (currentUserId.current === nextId) {
        return;
      }
      currentUserId.current = nextId;
      setUser(nextUser);
      setModules([]);
      setAssessments([]);
      setLoadStatus("idle");
      setLoadError(null);
      setFeedback(null);
      setSelectedYear("all");
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!active) return;
        applySessionUser(session?.user ?? null);
        setAuthChecking(false);
      },
    );

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        applySessionUser(data.session?.user ?? null);
        setAuthChecking(false);
      })
      .catch(() => {
        if (active) setAuthChecking(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    const userId = user.id;
    let cancelled = false;

    async function load() {
      try {
        const result = await fetchGradebook(userId);
        if (!cancelled) {
          setModules(result.modules);
          setAssessments(result.assessments);
          setLoadError(null);
          setLoadStatus("loaded");
        }
      } catch {
        if (!cancelled) {
          setModules([]);
          setAssessments([]);
          setLoadError(
            "We could not load your grade tracker. Check your connection and try again.",
          );
          setLoadStatus("error");
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [user]);

  async function retryLoad() {
    if (!user || loading) return;
    setLoadStatus("loading");
    setLoadError(null);
    try {
      const result = await fetchGradebook(user.id);
      setModules(result.modules);
      setAssessments(result.assessments);
      setLoadStatus("loaded");
    } catch {
      setLoadError(
        "We could not load your grade tracker. Check your connection and try again.",
      );
      setLoadStatus("error");
    }
  }

  async function handleAddModule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || addingModule) return;

    const institution = TERTIARY_INSTITUTIONS.find(
      (item) => item.id === institutionId,
    );
    const cleanProgramme = programmeName.trim();
    const cleanCode = moduleCode.trim();
    const cleanTitle = moduleTitle.trim();
    const year = Number(studyYear);
    const creditValue = Number(credits);

    let validation = "";
    if (!institution) validation = "Choose an institution from the ESHEC directory.";
    else if (!cleanProgramme || cleanProgramme.length > 160) validation = "Enter a programme name of 1 to 160 characters.";
    else if (!Number.isInteger(year) || year < 1 || year > 12) validation = "Choose a valid year of study.";
    else if (cleanCode.length > 30) validation = "Keep the module code to 30 characters or fewer.";
    else if (!cleanTitle || cleanTitle.length > 160) validation = "Enter a module title of 1 to 160 characters.";
    else if (!Number.isFinite(creditValue) || creditValue <= 0 || creditValue > 500) validation = "Enter valid credits greater than 0 and no more than 500.";

    if (validation) {
      setFeedback({ kind: "error", text: validation });
      return;
    }

    setAddingModule(true);
    setFeedback(null);

    try {
      const { data, error } = await supabase
        .from("tertiary_modules")
        .insert({
          owner_id: user.id,
          institution_id: institutionId,
          programme_name: cleanProgramme,
          study_year: year,
          module_code: cleanCode || null,
          module_title: cleanTitle,
          credits: roundTo(creditValue, 2),
        })
        .select(MODULE_COLUMNS)
        .single();

      if (error || !data) {
        setFeedback({
          kind: "error",
          text: "The module was not added. Please check the details and try again.",
        });
        return;
      }

      setModules((current) => [...current, data as ModuleRow]);
      setModuleCode("");
      setModuleTitle("");
      setCredits("");
      setFeedback({
        kind: "success",
        text: "Module added to your private grade tracker.",
      });
    } catch {
      setFeedback({
        kind: "error",
        text: "The module was not added. Check your connection and try again.",
      });
    } finally {
      setAddingModule(false);
    }
  }

  async function handleAddAssessment(
    moduleId: string,
    input: AssessmentInput,
  ): Promise<boolean> {
    if (!user || busyKey) return false;

    const existingWeight = assessments
      .filter((item) => item.module_id === moduleId)
      .reduce((total, item) => total + Number(item.weight_percent), 0);

    if (roundTo(existingWeight + input.weightPercent, 4) > 100) {
      setFeedback({
        kind: "error",
        text: "The assessment was not added because recorded weights cannot exceed 100%.",
      });
      return false;
    }

    setBusyKey(`assessment-${moduleId}`);
    setFeedback(null);

    try {
      const { data, error } = await supabase
        .from("tertiary_assessments")
        .insert({
          module_id: moduleId,
          owner_id: user.id,
          name: input.name,
          category: input.category,
          score: input.score,
          max_score: input.maxScore,
          weight_percent: input.weightPercent,
        })
        .select(ASSESSMENT_COLUMNS)
        .single();

      if (error || !data) {
        setFeedback({
          kind: "error",
          text: "The assessment mark was not saved. Please try again.",
        });
        return false;
      }

      setAssessments((current) => [...current, data as AssessmentRow]);
      setFeedback({
        kind: "success",
        text: "Assessment mark saved to your private record.",
      });
      return true;
    } catch {
      setFeedback({
        kind: "error",
        text: "The assessment mark was not saved. Check your connection and try again.",
      });
      return false;
    } finally {
      setBusyKey(null);
    }
  }

  async function handleDeleteAssessment(item: AssessmentRow) {
    if (!user || busyKey) return;
    if (!window.confirm(`Delete "${item.name}" from this module?`)) return;

    setBusyKey(`assessment-${item.id}`);
    setFeedback(null);

    try {
      const { data, error } = await supabase
        .from("tertiary_assessments")
        .delete()
        .eq("id", item.id)
        .eq("owner_id", user.id)
        .select("id")
        .single();

      if (error || !data) {
        setFeedback({
          kind: "error",
          text: "The assessment could not be deleted. Please try again.",
        });
        return;
      }

      setAssessments((current) => current.filter((row) => row.id !== item.id));
      setFeedback({ kind: "success", text: "Assessment mark deleted." });
    } catch {
      setFeedback({
        kind: "error",
        text: "The assessment could not be deleted. Check your connection and try again.",
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleDeleteModule(module: ModuleRow) {
    if (!user || busyKey) return;
    const count = assessments.filter((item) => item.module_id === module.id).length;
    if (
      !window.confirm(
        `Delete "${module.module_title}" and its ${count} recorded assessment mark${count === 1 ? "" : "s"}? This cannot be undone.`,
      )
    ) {
      return;
    }

    setBusyKey(`module-${module.id}`);
    setFeedback(null);

    try {
      const { data, error } = await supabase
        .from("tertiary_modules")
        .delete()
        .eq("id", module.id)
        .eq("owner_id", user.id)
        .select("id")
        .single();

      if (error || !data) {
        setFeedback({
          kind: "error",
          text: "The module could not be deleted. Please try again.",
        });
        return;
      }

      setModules((current) => current.filter((row) => row.id !== module.id));
      setAssessments((current) =>
        current.filter((row) => row.module_id !== module.id),
      );
      setFeedback({ kind: "success", text: "Module and its recorded marks deleted." });
    } catch {
      setFeedback({
        kind: "error",
        text: "The module could not be deleted. Check your connection and try again.",
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleSignOut() {
    if (busyKey === "signout") return;
    setBusyKey("signout");
    setFeedback(null);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setFeedback({ kind: "error", text: "We could not sign you out. Please try again." });
      }
    } catch {
      setFeedback({ kind: "error", text: "We could not sign you out. Check your connection and try again." });
    } finally {
      setBusyKey(null);
    }
  }

  const assessmentsByModule = useMemo(() => {
    const map = new Map<string, AssessmentRow[]>();
    for (const item of assessments) {
      const group = map.get(item.module_id) ?? [];
      group.push(item);
      map.set(item.module_id, group);
    }
    return map;
  }, [assessments]);

  const moduleViews = useMemo(
    () =>
      modules.map((module) => {
        const moduleAssessments = assessmentsByModule.get(module.id) ?? [];
        return {
          ...module,
          credits: Number(module.credits),
          assessments: moduleAssessments,
          standing: calculateModuleStanding(moduleAssessments),
        };
      }),
    [modules, assessmentsByModule],
  );

  const years = useMemo(
    () => [...new Set(moduleViews.map((item) => item.study_year))].sort((a, b) => a - b),
    [moduleViews],
  );
  const visibleModules =
    selectedYear === "all"
      ? moduleViews
      : moduleViews.filter((item) => item.study_year === selectedYear);
  const summary = calculateCreditWeightedStanding(visibleModules);
  const hasAssessedModules = summary.assessedModules > 0;

  return (
    <main className="min-h-screen text-white p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between mb-6">
          <div>
            <p className="mb-2 font-semibold uppercase tracking-wider text-cyan-300">
              Tertiary tools
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">
              🧮 Grade Tracker
            </h1>
            <p className="mt-3 max-w-3xl text-gray-300">
              Track modules by year and record your own assessment marks.
              See your credit-weighted standing across institutions.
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
                disabled={busyKey !== null}
                className="rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold hover:border-cyan-400 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-60"
              >
                {busyKey === "signout" ? "Signing out..." : "Sign out"}
              </button>
            </div>
          )}
        </div>

        <section className="mb-8 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-5 text-amber-50">
          <h2 className="font-bold">Unofficial personal grade record</h2>
          <p className="mt-1 text-sm leading-relaxed">
            These are marks you enter yourself for planning only. This is not
            an official transcript or result, and we do not assume your
            institution&apos;s pass marks or classifications. Never enter your
            results-portal password. Confirm official results with your institution.
          </p>
        </section>

        {authChecking ? (
          <div role="status" className="rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-300">
            Checking your account...
          </div>
        ) : !user ? (
          <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold mb-3">Sign in to use your grade tracker</h2>
            <p className="text-gray-300 mb-6">
              Your modules and assessment marks are private to your account.
              Sign in or create an account to begin.
            </p>
            <Link href="/login" className="inline-block rounded-2xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300">
              Sign in or create an account
            </Link>
          </section>
        ) : (
          <div className="space-y-6">
            <div role={feedback?.kind === "error" ? "alert" : "status"} aria-live="polite">
              {feedback && (
                <p className={`rounded-2xl border px-4 py-3 ${feedback.kind === "error" ? "border-red-400/40 bg-red-500/10 text-red-100" : "border-cyan-400/40 bg-cyan-500/10 text-cyan-100"}`}>
                  {feedback.text}
                </p>
              )}
            </div>

            {loading ? (
              <div role="status" className="rounded-3xl border border-white/10 bg-white/5 p-8 text-gray-300">
                Loading your private grade tracker...
              </div>
            ) : loadStatus === "error" ? (
              <div role="alert" className="rounded-3xl border border-red-400/40 bg-red-500/10 p-8">
                <h2 className="text-2xl font-bold mb-3">Your grade tracker could not be loaded</h2>
                <p className="text-red-100 mb-6">{loadError}</p>
                <button type="button" onClick={retryLoad} className="rounded-2xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-400">
                  Try again
                </button>
              </div>
            ) : (
              <>
                {modules.length > 0 && (
                  <section aria-label="Recorded standing summary" className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-bold">Recorded standing</h2>
                        <p className="mt-1 text-sm text-gray-400">
                          Based only on marks you have entered. Partial weighting may change your standing.
                        </p>
                      </div>
                      <div>
                        <label htmlFor="year-filter" className="mb-2 block text-sm font-semibold text-gray-200">
                          View year
                        </label>
                        <select
                          id="year-filter"
                          value={selectedYear}
                          onChange={(event) => setSelectedYear(event.target.value === "all" ? "all" : Number(event.target.value))}
                          className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm outline-none focus:border-cyan-400"
                        >
                          <option value="all">All years</option>
                          {years.map((year) => <option key={year} value={year}>Year {year}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="rounded-2xl bg-black/25 p-4">
                        <p className="text-sm text-gray-400">Credit-weighted standing</p>
                        <p className="mt-1 text-4xl font-bold text-cyan-400">
                          {hasAssessedModules && summary.standingPercent !== null ? `${formatNumber(summary.standingPercent)}%` : "—"}
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                          {selectedYear === "all" ? "Across all years" : `Year ${selectedYear}`} · recognized marks only
                        </p>
                      </div>
                      <div className="rounded-2xl bg-black/25 p-4">
                        <p className="text-sm text-gray-400">Modules with recorded marks</p>
                        <p className="mt-1 text-4xl font-bold text-cyan-400">{summary.assessedModules}<span className="text-xl text-gray-400"> / {summary.totalModules}</span></p>
                        <p className="mt-1 text-sm text-gray-400">Modules without marks are excluded from standing</p>
                      </div>
                      <div className="rounded-2xl bg-black/25 p-4">
                        <p className="text-sm text-gray-400">Credits with recorded marks</p>
                        <p className="mt-1 text-4xl font-bold text-cyan-400">{formatNumber(summary.assessedCredits)}<span className="text-xl text-gray-400"> / {formatNumber(summary.totalCredits)}</span></p>
                        <p className="mt-1 text-sm text-gray-400">Credit values are the ones you entered</p>
                      </div>
                    </div>
                  </section>
                )}

                <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">Add a module you are taking</h2>
                  <p className="text-gray-400 mb-6">
                    Works for any registered institution. Enter the module details from your official programme handbook.
                  </p>
                  <form onSubmit={handleAddModule} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="grade-institution" className="mb-2 block font-semibold">Institution</label>
                        <select id="grade-institution" value={institutionId} onChange={(event) => setInstitutionId(event.target.value)} disabled={addingModule} required className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 disabled:opacity-60">
                          <option value="">Select institution</option>
                          {TERTIARY_INSTITUTIONS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="grade-programme" className="mb-2 block font-semibold">Programme or course</label>
                        <input id="grade-programme" type="text" value={programmeName} onChange={(event) => setProgrammeName(event.target.value)} maxLength={160} disabled={addingModule} placeholder="e.g. BSc in Computer Science" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 disabled:opacity-60" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                      <div>
                        <label htmlFor="grade-year" className="mb-2 block font-semibold">Year of study</label>
                        <select id="grade-year" value={studyYear} onChange={(event) => setStudyYear(event.target.value)} disabled={addingModule} className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 disabled:opacity-60">
                          {Array.from({ length: 12 }, (_, index) => index + 1).map((year) => <option key={year} value={year}>Year {year}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="grade-code" className="mb-2 block font-semibold">Module code <span className="text-gray-400">(optional)</span></label>
                        <input id="grade-code" type="text" value={moduleCode} onChange={(event) => setModuleCode(event.target.value)} maxLength={30} disabled={addingModule} placeholder="e.g. CSC101" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 disabled:opacity-60" />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="grade-title" className="mb-2 block font-semibold">Module title</label>
                        <input id="grade-title" type="text" value={moduleTitle} onChange={(event) => setModuleTitle(event.target.value)} maxLength={160} disabled={addingModule} placeholder="e.g. Introduction to Programming" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 disabled:opacity-60" />
                      </div>
                      <div>
                        <label htmlFor="grade-credits" className="mb-2 block font-semibold">Credits</label>
                        <input id="grade-credits" type="number" min="0.01" max="500" step="0.01" value={credits} onChange={(event) => setCredits(event.target.value)} disabled={addingModule} placeholder="e.g. 12" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 disabled:opacity-60" />
                      </div>
                    </div>
                    <button type="submit" disabled={addingModule} className="rounded-2xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 disabled:cursor-not-allowed disabled:opacity-60">
                      {addingModule ? "Adding module..." : "Add module"}
                    </button>
                  </form>
                </section>

                <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">
                    My Modules {selectedYear !== "all" && <span className="text-cyan-300">· Year {selectedYear}</span>}
                  </h2>
                  {visibleModules.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-white/15 bg-black/20 p-6 text-gray-300">
                      {modules.length === 0 ? "No modules yet. Add your first module above. It will stay here after you reload." : "No modules in this year. Choose All years or add a module for this year."}
                    </p>
                  ) : (
                    <div className="space-y-5">
                      {visibleModules.map((module) => {
                        const institution = TERTIARY_INSTITUTIONS.find((item) => item.id === module.institution_id);
                        const standing = module.standing;
                        const moduleBusy = busyKey !== null;
                        const overWeighted = standing.recordedWeight > 100.005;
                        return (
                          <article key={module.id} className="rounded-3xl border border-white/10 bg-black/20 p-5 md:p-6">
                            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                              <div className="min-w-0">
                                <p className="text-sm text-gray-400">{institution?.name ?? "Institution not found"} · Year {module.study_year} · {module.programme_name}</p>
                                <h3 className="mt-1 text-2xl font-bold break-words">
                                  {module.module_code && <span className="text-cyan-300">{module.module_code} · </span>}
                                  {module.module_title}
                                </h3>
                                <p className="mt-2 text-sm text-gray-300">Credits: {formatNumber(module.credits)}</p>
                              </div>
                              <div className="text-left lg:text-right shrink-0">
                                {standing.standingPercent !== null ? (
                                  <>
                                    <p className="text-3xl font-bold text-cyan-400">{formatNumber(standing.standingPercent)}%</p>
                                    <p className="text-sm text-gray-400">Recorded module standing</p>
                                    <p className="mt-1 text-sm text-gray-300">
                                      Recorded weighting: {formatNumber(standing.recordedWeight)}% {standing.isWeightingComplete ? "(complete weighting recorded)" : "(partial)"}
                                    </p>
                                  </>
                                ) : (
                                  <p className="text-gray-400">No marks recorded yet</p>
                                )}
                              </div>
                            </div>
                            {overWeighted && (
                              <p className="mt-3 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-100">
                                Recorded weights exceed 100%. Review the marks below; calculations use the recorded weighting of {formatNumber(standing.recordedWeight)}%.
                              </p>
                            )}
                            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                              <div className="h-full rounded-full bg-cyan-400" style={{ width: `${Math.min(100, Math.max(0, standing.recordedWeight))}%` }} />
                            </div>
                            <div className="mt-4">
                              <h4 className="mb-2 font-semibold">Recorded assessments ({module.assessments.length})</h4>
                              {module.assessments.length === 0 ? (
                                <p className="text-sm text-gray-400">Add marks for assignments, tests, practicals or exams as you receive them.</p>
                              ) : (
                                <ul className="space-y-2">
                                  {module.assessments.map((item) => (
                                    <li key={item.id} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                                      <div>
                                        <p className="font-semibold">{item.name} <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-xs font-normal text-gray-300">{item.category}</span></p>
                                        <p className="mt-1 text-sm text-gray-300">
                                          Mark: {formatNumber(Number(item.score))} / {formatNumber(Number(item.max_score))} · Weight: {formatNumber(Number(item.weight_percent))}%
                                        </p>
                                      </div>
                                      <button type="button" onClick={() => handleDeleteAssessment(item)} disabled={moduleBusy} className="self-start sm:self-auto rounded-xl border border-red-400/30 px-3 py-2 text-sm font-semibold text-red-200 hover:border-red-300 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60">
                                        {busyKey === `assessment-${item.id}` ? "Deleting..." : "Delete mark"}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                            <AssessmentForm moduleId={module.id} existingWeight={standing.recordedWeight} busy={moduleBusy} onAdd={handleAddAssessment} />
                            <div className="mt-4 flex justify-end">
                              <button type="button" onClick={() => handleDeleteModule(module)} disabled={moduleBusy} className="rounded-xl border border-red-400/30 px-4 py-2 text-sm font-semibold text-red-200 hover:border-red-300 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60">
                                {busyKey === `module-${module.id}` ? "Deleting module..." : "Delete module"}
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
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
