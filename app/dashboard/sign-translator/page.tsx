"use client";

import { useState } from "react";

export default function SignTranslator() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const translate = () => {
    if (!text.trim()) {
      setResult("Please enter text.");
      return;
    }

    setResult(
      `Sign Language Translation for: "${text}" (Demo Version)`
    );
  };

  return (
    <div className="p-8">

      <h1 className="text-5xl font-bold text-cyan-400 mb-6">
        🤟 Sign Translator — Demo Only
      </h1>

      <p className="text-gray-300 mb-8">
        This local demonstration echoes your text with a demo label.
        It does not recognize or produce sign language.
      </p>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-8">

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to translate..."
          className="w-full h-40 p-4 rounded-2xl bg-black/20"
        />

        <button
          onClick={translate}
          className="mt-4 bg-cyan-500 text-black px-6 py-3 rounded-2xl font-bold"
        >
          Translate
        </button>

      </div>

      <div className="bg-gradient-to-r from-cyan-700 to-blue-900 rounded-3xl p-6">

        <h2 className="text-2xl font-bold mb-4">
          Translation Output
        </h2>

        <p>{result}</p>

      </div>

      <div className="grid md:grid-cols-4 gap-4 mt-10">

        <div className="bg-white/5 p-5 rounded-2xl">
          Text to sign is planned
        </div>

        <div className="bg-white/5 p-5 rounded-2xl">
          Sign to text is planned
        </div>

        <div className="bg-white/5 p-5 rounded-2xl">
          Voice to text is planned
        </div>

        <div className="bg-white/5 p-5 rounded-2xl">
          Text to voice is planned
        </div>

      </div>

    </div>
  );
}
