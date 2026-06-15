"use client";

import { useState } from "react";

export default function StudyPlanner() {
  const [tasks, setTasks] = useState([
    { text: "Economics - Market Failure", done: true },
    { text: "Accounting - Ledger Accounts", done: true },
    { text: "Biology - Respiration", done: false },
    { text: "Mathematics - Algebra", done: false },
    { text: "English - Summary Writing", done: false },
  ]);

  const toggleTask = (index: number) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  return (
    <div className="p-8">

      <h1 className="text-5xl font-bold text-cyan-400 mb-8">
        📅 Study Planner
      </h1>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Today's Study Tasks
        </h2>

        <div className="space-y-4">

          {tasks.map((task, index) => (

            <div
              key={index}
              className="flex items-center gap-4 bg-black/20 p-4 rounded-xl"
            >

              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(index)}
              />

              <span
                className={
                  task.done
                    ? "line-through text-gray-400"
                    : ""
                }
              >
                {task.text}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}