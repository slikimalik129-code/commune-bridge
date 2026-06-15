"use client";

export default function AccessibilityCenter() {
  return (
    <div className="p-8">

      <h1 className="text-5xl font-bold text-cyan-400 mb-6">
        ♿ Accessibility Center
      </h1>

      <p className="text-gray-300 mb-8">
        Inclusive communication and learning tools for everyone.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <a
          href="/dashboard/sign-translator"
          className="bg-white/5 border border-white/10 rounded-3xl p-6"
        >
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">
            🤟 Sign Translator
          </h2>
          <p>Convert text and speech into sign language.</p>
        </a>

        <a
          href="/dashboard/translation"
          className="bg-white/5 border border-white/10 rounded-3xl p-6"
        >
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">
            🌍 Language Translation
          </h2>
          <p>Translate between multiple languages.</p>
        </a>

        <a
          href="/dashboard/studyguru"
          className="bg-white/5 border border-white/10 rounded-3xl p-6"
        >
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">
            🎓 Accessible Learning
          </h2>
          <p>Study resources designed for all learners.</p>
        </a>

      </div>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

          <h2 className="text-3xl font-bold mb-4">
            🔊 Text to Speech
          </h2>

          <p>
            Convert written text into spoken audio.
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

          <h2 className="text-3xl font-bold mb-4">
            🎤 Speech to Text
          </h2>

          <p>
            Convert spoken language into readable text.
          </p>

        </div>

      </div>

      <div className="mt-10 bg-gradient-to-r from-cyan-700 to-blue-900 rounded-3xl p-8">

        <h2 className="text-3xl font-bold mb-4">
          🌟 Commune Bridge Mission
        </h2>

        <p>
          Empowering communities through accessibility,
          education, communication and digital inclusion.
        </p>

      </div>

    </div>
  );
}