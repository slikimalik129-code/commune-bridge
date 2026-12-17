"use client";

export default function StudentPortal() {
  return (
    <div className="p-8">

      <h1 className="text-5xl font-bold text-cyan-400 mb-8">
        🎓 Student Portal
      </h1>

      <p className="mb-8 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-amber-100">
        Prototype preview with sample figures. These numbers are not linked
        to an account or measured from your activity.
      </p>

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
          <h2 className="text-3xl font-bold text-cyan-400">7</h2>
          <p>Day Streak</p>
        </div>

        <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
          <h2 className="text-3xl font-bold text-cyan-400">12</h2>
          <p>Study Sessions</p>
        </div>

        <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
          <h2 className="text-3xl font-bold text-cyan-400">25%</h2>
          <p>Progress</p>
        </div>

        <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
          <h2 className="text-3xl font-bold text-cyan-400">8</h2>
          <p>Subjects</p>
        </div>

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        <div className="bg-white/5 rounded-3xl p-6 border border-white/10">

          <h2 className="text-2xl font-bold mb-4">
            📚 My Subjects
          </h2>

          <ul className="space-y-3">
            <li>Mathematics</li>
            <li>Biology</li>
            <li>Economics</li>
            <li>Accounting</li>
            <li>Business Studies</li>
            <li>English</li>
            <li>Religious Education</li>
            <li>SiSwati</li>
          </ul>

        </div>

        <div className="bg-white/5 rounded-3xl p-6 border border-white/10">

          <h2 className="text-2xl font-bold mb-4">
            🎯 Recommended Study Methods
          </h2>

          <ul className="space-y-3">
            <li>Active Recall</li>
            <li>Feynman Technique</li>
            <li>Pomodoro Technique</li>
            <li>Mind Mapping</li>
            <li>Spaced Repetition</li>
          </ul>

        </div>

      </div>

    </div>
  );
}
