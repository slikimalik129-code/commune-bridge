"use client";

import { useState } from "react";

const categories = [
  {
    title: "🔢 Mathematics",
    subjects: [
      "Mathematics",
      "Additional Mathematics",
    ],
  },
  {
    title: "🧪 Sciences",
    subjects: [
      "Biology",
      "Chemistry",
      "Physics",
      "Combined Science",
      "Agriculture",
    ],
  },
  {
    title: "💼 Commercial Subjects",
    subjects: [
      "Economics",
      "Accounting",
      "Business Studies",
      "Commerce",
    ],
  },
  {
    title: "🌍 Humanities",
    subjects: [
      "Geography",
      "History",
      "Religious Education",
    ],
  },
  {
    title: "💻 Technology",
    subjects: [
      "ICT",
      "Computer Science",
      "Design & Technology",
    ],
  },
  {
    title: "🎨 Creative Subjects",
    subjects: [
      "Art & Design",
      "Music",
      "Physical Education",
    ],
  },
  {
    title: "🗣 Languages",
    subjects: [
      "English Language",
      "English Literature",
      "SiSwati",
      "French",
      "Spanish",
      "Portuguese",
    ],
  },
];

export default function LearningHub() {
  const [search, setSearch] = useState("");

  return (
    <div className="p-8">

      <h1 className="text-5xl font-bold text-cyan-400 mb-4">
        🎓 Learning Hub — Prototype
      </h1>

      <p className="text-gray-300 mb-8">
        Explore a preview subject directory with local search. Counts,
        countdown and performance figures below are sample content,
        and the listed resources are not yet available.
      </p>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Search subjects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-3xl font-bold text-cyan-400">25+</h2>
          <p>Subject areas previewed</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-3xl font-bold text-cyan-400">10+</h2>
          <p>Study Techniques</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-3xl font-bold text-cyan-400">Planned</h2>
          <p>Practice question bank</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-3xl font-bold text-cyan-400">24/7</h2>
          <p>AI support — planned</p>
        </div>

      </div>

      {/* Countdown */}

      <div className="bg-gradient-to-r from-blue-700 to-cyan-700 rounded-3xl p-8 mb-10">

        <h2 className="text-3xl font-bold">
          ⏳ EGCSE Exam Countdown
        </h2>

        <p className="text-5xl font-bold mt-4">
          30 Days
        </p>

        <p className="mt-2">
          Stay consistent and revise daily.
        </p>

      </div>

      {/* Subject Categories */}

      <div className="grid lg:grid-cols-2 gap-8">

        {categories.map((category) => (

          <div
            key={category.title}
            className="bg-white/5 border border-white/10 rounded-3xl p-6"
          >

            <h2 className="text-2xl font-bold text-cyan-400 mb-4">
              {category.title}
            </h2>

            <div className="grid grid-cols-2 gap-3">

              {category.subjects
                .filter((subject) =>
                  subject
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((subject) => (

                  <div
                    key={subject}
                    className="bg-black/20 rounded-xl p-3"
                  >
                    {subject}
                  </div>

                ))}

            </div>

          </div>

        ))}

      </div>

      {/* Quick Access */}

      <div className="mt-10 bg-gradient-to-r from-cyan-700 to-blue-900 p-8 rounded-3xl">

        <h2 className="text-3xl font-bold mb-4">
          🚀 Quick Access
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <a
            href="/dashboard/studyguru"
            className="bg-white/10 rounded-2xl p-4"
          >
            📚 Study Guru
          </a>

          <a
            href="/dashboard/exam-generator"
            className="bg-white/10 rounded-2xl p-4"
          >
            📝 Exam Generator
          </a>

          <a
            href="/dashboard/study-planner"
            className="bg-white/10 rounded-2xl p-4"
          >
            📅 Study Planner
          </a>

        </div>

      </div>

      {/* Learning Resources */}

      <div className="mt-10">

        <h2 className="text-3xl font-bold mb-6">
          📂 Learning Resources
        </h2>

        <div className="grid md:grid-cols-4 gap-4">

          <div className="bg-white/5 rounded-2xl p-5">
            📖 Notes
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            📝 Past Papers
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            🎥 Video Lessons
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            🤖 AI Tutor — planned
          </div>

        </div>

      </div>

      {/* Performance */}

      <div className="mt-10">

        <h2 className="text-3xl font-bold mb-6">
          📊 Performance Overview — Sample Only
        </h2>

        <div className="grid md:grid-cols-4 gap-4">

          <div className="bg-white/5 rounded-2xl p-5">
            Economics: 82%
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            Accounting: 75%
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            Mathematics: 68%
          </div>

          <div className="bg-white/5 rounded-2xl p-5">
            Biology: 79%
          </div>

        </div>

      </div>

    </div>
  );
}
