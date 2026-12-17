"use client";

import PomodoroTimer from "../../components/PomodoroTimer";

import { motion } from "framer-motion";

import { useState } from "react";



const techniques = [
  "Active Recall",
  "Feynman Technique",
  "Spaced Repetition",
  "Pomodoro Technique",
  "Interleaving",
  "SQ3R Method",
  "Cornell Notes",
  "Mind Mapping",
  "Mnemonics",
  "Chunking",
];

const subjects = [
  "Mathematics",
  "Biology",
  "Economics",
  "Accounting",
  "Business Studies",
  "English",
  "Religious Education",
  "SiSwati",
];

const flashcards = [
  {
    question: "What is Active Recall?",
    answer: "Testing yourself instead of rereading notes."
  },
  {
    question: "What is the Feynman Technique?",
    answer: "Learning by teaching concepts in simple language."
  },
  {
    question: "What is Spaced Repetition?",
    answer: "Reviewing information at increasing intervals."
  },
];

export default function StudyGuruPage() {

    const [response, setResponse] = useState(
  "Welcome to Study Guru. Select a learning tool below."
);

  return (
    <main className="min-h-screen p-8">

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-5xl font-bold text-cyan-400">
          🎓 Study Guru
        </h1>

        <p className="text-gray-300 mt-3 text-lg">
          Explore study techniques, starter flashcards and
          revision prompts. Features that are demonstrations
          are clearly labelled.
        </p>
      </motion.div>

      {/* QUICK STATS */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
          <h2 className="text-3xl font-bold text-cyan-400">
            10
          </h2>
          <p>Study technique guides</p>
        </div>

        <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
          <h2 className="text-3xl font-bold text-cyan-400">
            8
          </h2>
          <p>Subject areas previewed</p>
        </div>

        <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
          <h2 className="text-3xl font-bold text-cyan-400">
            Local
          </h2>
          <p>Study tips and focus timer</p>
        </div>

        <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
          <h2 className="text-3xl font-bold text-cyan-400">
            3
          </h2>
          <p>Starter flashcards</p>
        </div>

      </div>

      {/* STUDY TECHNIQUES */}

      <div className="mb-10">

        <h2 className="text-3xl font-bold mb-6">
          📚 Study Techniques
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {techniques.map((technique, index) => (
            <motion.div
              key={technique}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-cyan-400 transition-all"
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-2">
                {technique}
              </h3>

              <p className="text-gray-300">
                Learn and apply this technique to improve
                retention, focus and academic performance.
              </p>
            </motion.div>
          ))}

        </div>

      </div>

      <div className="mb-10">

  <h2 className="text-3xl font-bold mb-6">
    📖 Subjects
  </h2>

  <div className="grid md:grid-cols-4 gap-4">

    {subjects.map((subject) => (

      <div
        key={subject}
        className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-cyan-400"
      >
        <h3 className="font-bold text-cyan-400">
          {subject}
        </h3>

        <p className="text-gray-400 text-sm mt-2">
          Study materials coming soon.
        </p>

      </div>

    ))}

  </div>

</div>

{/* LANGUAGE LEARNING */}

<div className="mb-10">
  <h2 className="text-3xl font-bold mb-3">
    Language learning
  </h2>
  <p className="text-gray-400">
    Language lessons are planned and are not available yet.
  </p>
</div>

{/* SIGN LANGUAGE HUB */}

<div className="mb-10">

  <h2 className="text-3xl font-bold mb-6">
    🤟 Sign Language Hub
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

    {[
      "Alphabet",
      "Numbers",
      "Greetings",
      "Daily Phrases",
      "Emergency Signs",
      "Family",
      "School",
      "Business"
    ].map((item) => (

      <div
        key={item}
        className="bg-white/5 border border-white/10 rounded-3xl p-6"
      >
        <h3 className="font-bold text-cyan-400">
          {item}
        </h3>

        <p className="mt-2 text-gray-400">
          Interactive lessons coming soon.
        </p>

      </div>

    ))}

  </div>

</div>

{/* FLASHCARDS */}

<div className="mb-10">

  <h2 className="text-3xl font-bold mb-6">
    🃏 Flashcards
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    {flashcards.map((card,index) => (

      <div
        key={index}
        className="bg-white/5 border border-white/10 rounded-3xl p-6"
      >

        <h3 className="text-cyan-400 font-bold mb-3">
          Question
        </h3>

        <p className="mb-5">
          {card.question}
        </p>

        <h3 className="text-cyan-400 font-bold mb-3">
          Answer
        </h3>

        <p>
          {card.answer}
        </p>

      </div>

    ))}

  </div>

</div>

      <PomodoroTimer />

      <div className="mb-10">

  <h2 className="text-3xl font-bold mb-6">
    📈 Example Learning Progress
  </h2>
  <p className="mb-6 text-gray-400">
    Sample figures for illustration only. They are not measured progress.
  </p>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
      <h3 className="text-cyan-400 text-3xl font-bold">
        25%
      </h3>
      <p>Course completion (example)</p>
    </div>

    <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
      <h3 className="text-cyan-400 text-3xl font-bold">
        12
      </h3>
      <p>Study sessions (example)</p>
    </div>

    <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
      <h3 className="text-cyan-400 text-3xl font-bold">
        7
      </h3>
      <p>Day streak (example)</p>
    </div>

    <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-6">

  <h2 className="text-2xl font-bold mb-2">
    🔥 Study Streak (example)
  </h2>

  <p className="text-5xl font-bold">
    7 Days
  </p>

  <p className="mt-2">
    Keep learning daily to build momentum.
  </p>

</div>

  </div>

</div>

  {/* STUDY COACH DEMO */}

<section className="bg-gradient-to-r from-cyan-700 to-blue-900 p-8 rounded-3xl">

  <h2 className="text-4xl font-bold mb-4">
    🤖 Study Coach — local demo
  </h2>

  <p className="text-lg text-gray-100 mb-6">
    This is a demonstration of quick study prompts. Live AI chat
    is not connected yet. Choose a prompt below to see a
    prewritten study suggestion.
  </p>

  <h3 className="text-xl font-bold mb-4">
    Example conversation
  </h3>

  <div className="bg-black/30 rounded-3xl p-6 mb-6">

    <div className="bg-cyan-500 text-black p-4 rounded-2xl mb-4 max-w-xl">
      How can I improve my Economics grades?
    </div>

    <div className="bg-white/10 p-4 rounded-2xl max-w-2xl">
      Focus on Active Recall, past papers and
      Spaced Repetition. Study 30 minutes daily
      and test yourself regularly.
    </div>

  </div>

  <h3 className="text-xl font-bold mb-4">
    Try a local study prompt
  </h3>

  <div className="grid md:grid-cols-4 gap-4">

  <button
    type="button"
    onClick={() =>
      setResponse(
        "Recommended Plan: 25-minute Pomodoro sessions, Active Recall, and daily revision."
      )
    }
    className="bg-white/10 p-4 rounded-2xl"
  >
    📚 Create Study Plan
  </button>

  <button
    type="button"
    onClick={() =>
      setResponse(
        "Quiz: What is Opportunity Cost? Answer before checking your notes."
      )
    }
    className="bg-white/10 p-4 rounded-2xl"
  >
    📝 Generate Quiz
  </button>

  <button
    type="button"
    onClick={() =>
      setResponse(
        "Active Recall improves retention by forcing your brain to retrieve information."
      )
    }
    className="bg-white/10 p-4 rounded-2xl"
  >
    🧠 Explain Topic
  </button>

  <button
    type="button"
    onClick={() =>
      setResponse(
        "Exam Tip: Practice past papers under timed conditions."
      )
    }
    className="bg-white/10 p-4 rounded-2xl"
  >
    🎯 Exam Tips
  </button>

  </div>

  <div className="mt-6 bg-black/20 rounded-2xl p-5" aria-live="polite">
    <h3 className="font-bold text-cyan-400 mb-2">
      Study Guru Response
    </h3>

    <p>{response}</p>
  </div>

</section>

    </main>
  );
}
