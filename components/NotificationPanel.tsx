"use client";

import { useState } from "react";

export default function NotificationPanel() {
  const [open, setOpen] = useState(false);

  const notifications = [
    "🚖 Driver arriving in 3 minutes",
    "🍔 Food order confirmed",
    "🚨 Emergency services nearby",
    "🌍 Translation completed",
  ];

  return (
    <div className="fixed top-6 right-6 z-50">

      <button
        onClick={() => setOpen(!open)}
        className="relative bg-cyan-500 hover:bg-cyan-400 text-black p-3 rounded-full shadow-xl"
      >
        🔔

        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
          {notifications.length}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">

          <div className="p-4 border-b border-white/10 font-bold">
            Notifications
          </div>

          {notifications.map((note, index) => (
            <div
              key={index}
              className="p-4 border-b border-white/10 hover:bg-white/5"
            >
              {note}
            </div>
          ))}

          <button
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