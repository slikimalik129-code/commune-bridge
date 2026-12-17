"use client";

export default function AccessibilityCenter() {
  return (
    <div className="p-8">

      <h1 className="text-5xl font-bold text-cyan-400 mb-6">
        ♿ Accessibility Center
      </h1>

      <p className="text-gray-300 mb-8">
        A preview of planned inclusive communication and learning tools.
        The cards below describe intended features, not live capabilities.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <a
          href="/dashboard/sign-translator"
          className="bg-white/5 border border-white/10 rounded-3xl p-6"
        >
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">
            🤟 Sign Translator
          </h2>
          <p>Planned sign-language tools. The current page is a demo only.</p>
        </a>

        <a
          href="/dashboard/translation"
          className="bg-white/5 border border-white/10 rounded-3xl p-6"
        >
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">
            🌍 Language Translation
          </h2>
          <p>Planned language translation, not yet connected.</p>
        </a>

        <a
          href="/dashboard/studyguru"
          className="bg-white/5 border border-white/10 rounded-3xl p-6"
        >
          <h2 className="text-2xl font-bold text-cyan-400 mb-2">
            🎓 Accessible Learning
          </h2>
          <p>Study Guru offers study guides and local demo prompts. Personal progress tools are still being built.</p>
        </a>

      </div>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

          <h2 className="text-3xl font-bold mb-4">
            🔊 Text to Speech
          </h2>

          <p>
            Planned feature — text-to-speech is not available yet.
          </p>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

          <h2 className="text-3xl font-bold mb-4">
            🎤 Speech to Text
          </h2>

          <p>
            Planned feature — speech-to-text is not available yet.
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
