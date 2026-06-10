"use client";

import { useEffect, useState } from "react";

export default function PomodoroTimer() {

  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (running && seconds > 0) {
      timer = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [running, seconds]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

      <h2 className="text-2xl font-bold mb-4">
        ⏱ Pomodoro Timer
      </h2>

      <div className="text-5xl font-bold text-cyan-400 mb-4">

        {minutes.toString().padStart(2, "0")}:
        {remainingSeconds.toString().padStart(2, "0")}

      </div>

      <div className="flex gap-3">

        <button
          onClick={() => setRunning(true)}
          className="bg-cyan-500 text-black px-5 py-2 rounded-xl font-bold"
        >
          Start
        </button>

        <button
          onClick={() => setRunning(false)}
          className="bg-red-500 px-5 py-2 rounded-xl font-bold"
        >
          Pause
        </button>

        <button
          onClick={() => {
            setRunning(false);
            setSeconds(1500);
          }}
          className="bg-gray-700 px-5 py-2 rounded-xl font-bold"
        >
          Reset
        </button>

      </div>

    </div>
  );
}