"use client";

import { useState } from "react";

const updates = [
  {
    title: "Study Planner is live",
    detail:
      "Create an account and sign in to save your private study tasks.",
  },
  {
    title: "Many screens are still prototypes",
    detail:
      "Ride, food, emergency, translation and other services are not live yet.",
  },
];

export default function NotificationPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-6 right-6 z-50">

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="commune-bridge-updates"
        aria-label={
          open
            ? "Close Commune Bridge updates"
            : `Open Commune Bridge updates (${updates.length})`
        }
        className="relative bg-cyan-500 hover:bg-cyan-400 text-black p-3 rounded-full shadow-xl"
      >
        🔔

        <span
          aria-hidden="true"
          className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full"
        >
          {updates.length}
        </span>
      </button>

      {open && (
        <div
          id="commune-bridge-updates"
          role="region"
          aria-label="Commune Bridge updates"
          className="absolute right-0 mt-3 w-80 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        >

          <div className="p-4 border-b border-white/10 font-bold">
            Commune Bridge updates
          </div>

          {updates.map((update) => (
            <div
              key={update.title}
              className="p-4 border-b border-white/10"
            >
              <p className="font-semibold text-cyan-300">
                {update.title}
              </p>
              <p className="mt-1 text-sm text-gray-300">
                {update.detail}
              </p>
            </div>
          ))}

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full p-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold"
          >
            Close
          </button>

        </div>
      )}

    </div>
  );
}
