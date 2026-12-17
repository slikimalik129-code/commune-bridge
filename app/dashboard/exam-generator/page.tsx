"use client";

import { useState } from "react";

export default function ExamGenerator() {
  const [subject, setSubject] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);

  const generateQuestions = (selectedSubject: string) => {
    setSubject(selectedSubject);

    const bank: Record<string, string[]> = {
      Economics: [
        "Define opportunity cost.",
        "Explain two causes of inflation.",
        "Discuss the advantages and disadvantages of free trade.",
        "Explain how demand and supply determine price.",
      ],

      Accounting: [
        "State the accounting equation.",
        "Define capital.",
        "Explain depreciation.",
        "Prepare a simple ledger account.",
      ],

      "Business Studies": [
        "Define entrepreneurship.",
        "Explain market research.",
        "State three objectives of a business.",
        "Discuss methods of promotion.",
      ],

      Mathematics: [
        "Solve: 3x + 5 = 20.",
        "Calculate the mean of 5, 8, 10, 12.",
        "Find the area of a circle with radius 7cm.",
        "Simplify: 2(x + 4) - 3x.",
      ],

      "Additional Mathematics": [
        "Differentiate x² + 3x.",
        "Solve x² - 5x + 6 = 0.",
        "Find the gradient of y = 4x - 7.",
        "Solve simultaneous equations.",
      ],

      Biology: [
        "Explain photosynthesis.",
        "Define respiration.",
        "State three characteristics of living organisms.",
        "Describe the function of the heart.",
      ],

      Chemistry: [
        "Define an element.",
        "Explain ionic bonding.",
        "State three properties of acids.",
        "Describe electrolysis.",
      ],

      Physics: [
        "Define velocity.",
        "State Newton's First Law.",
        "Explain kinetic energy.",
        "Describe how a transformer works.",
      ],

      ICT: [
        "Define RAM.",
        "Explain cloud computing.",
        "State advantages of databases.",
        "Describe network topologies.",
      ],

      "Computer Science": [
        "Define an algorithm.",
        "Explain the difference between RAM and ROM.",
        "State the purpose of a compiler.",
        "Describe inheritance in OOP.",
      ],

      Geography: [
        "Define urbanisation.",
        "Explain causes of migration.",
        "Describe river erosion.",
        "Discuss climate change effects.",
      ],

      History: [
        "State causes of World War I.",
        "Explain colonialism.",
        "Describe the Cold War.",
        "Discuss independence movements in Africa.",
      ],

      "Religious Education": [
        "Explain forgiveness.",
        "Describe the importance of prayer.",
        "State teachings about honesty.",
        "Discuss the role of faith in society.",
      ],

      Agriculture: [
        "Define crop rotation.",
        "State advantages of irrigation.",
        "Explain soil conservation.",
        "Describe livestock management.",
      ],

      English: [
        "Write a formal letter.",
        "Identify the main idea of a passage.",
        "Explain the use of metaphors.",
        "Write a descriptive paragraph.",
      ],

      SiSwati: [
        "Chaza inshokutsi yesaga.",
        "Bhala indzaba ngemphilo yesikolwa.",
        "Humusha lesigaba.",
        "Sebentisa emagama ngendlela lefanele.",
      ],

      French: [
        "Présentez-vous.",
        "Décrivez votre école.",
        "Conjuguez le verbe être.",
        "Écrivez un court paragraphe.",
      ],

      Spanish: [
        "Preséntate.",
        "Describe tu escuela.",
        "Conjuga el verbo ser.",
        "Escribe un párrafo corto.",
      ],

      Portuguese: [
        "Apresente-se.",
        "Descreva sua escola.",
        "Conjugue o verbo ser.",
        "Escreva um pequeno parágrafo.",
      ],
    };

    setQuestions(
      bank[selectedSubject] || [
        "Questions for this subject are coming soon.",
      ]
    );
  };

  return (
    <div className="p-8">

      <h1 className="text-5xl font-bold text-cyan-400 mb-6">
        📝 Practice Question Generator
      </h1>

      <p className="text-gray-300 mb-8">
        Choose a subject to see fixed practice prompts from a local
        question bank. This is not a live AI service and does not mark answers.
      </p>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-8">

        <h2 className="text-2xl font-bold mb-4">
          Select Subject
        </h2>

        <select
          value={subject}
          onChange={(e) => generateQuestions(e.target.value)}
          className="w-full p-4 rounded-2xl bg-black/20 border border-white/10"
        >
          <option value="">Choose a Subject</option>

          <option>Economics</option>
          <option>Accounting</option>
          <option>Business Studies</option>
          <option>Mathematics</option>
          <option>Additional Mathematics</option>
          <option>Biology</option>
          <option>Chemistry</option>
          <option>Physics</option>
          <option>ICT</option>
          <option>Computer Science</option>
          <option>Geography</option>
          <option>History</option>
          <option>Religious Education</option>
          <option>Agriculture</option>
          <option>English</option>
          <option>SiSwati</option>
          <option>French</option>
          <option>Spanish</option>
          <option>Portuguese</option>
        </select>

      </div>

      <div className="bg-gradient-to-r from-cyan-700 to-blue-900 rounded-3xl p-6">

        <h2 className="text-2xl font-bold mb-4">
          Generated Questions
        </h2>

        {questions.length === 0 ? (
          <p>Select a subject to generate questions.</p>
        ) : (
          <ul className="space-y-4">

            {questions.map((question, index) => (
              <li
                key={index}
                className="bg-black/20 rounded-xl p-4"
              >
                {index + 1}. {question}
              </li>
            ))}

          </ul>
        )}

      </div>

      <div className="grid md:grid-cols-4 gap-4 mt-10">

        <div className="bg-white/5 rounded-2xl p-5">
          📚 19 Subjects
        </div>

        <div className="bg-white/5 rounded-2xl p-5">
          📝 Practice Questions
        </div>

        <div className="bg-white/5 rounded-2xl p-5">
          🎯 Exam Preparation
        </div>

        <div className="bg-white/5 rounded-2xl p-5">
            📚 Local practice prompts
        </div>

      </div>

    </div>
  );
}
