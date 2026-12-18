"use client";

import Link from "next/link";
import { useState } from "react";
import {
  VERIFIED_PROGRAMMES,
  VERIFIED_PROGRAMME_SOURCES,
} from "@/lib/verified-programmes";

function typeStyle(type: string) {
  if (type === "Core") {
    return "border-green-400/40 bg-green-500/10 text-green-200";
  }
  if (type.toLowerCase().includes("elective")) {
    return "border-amber-400/40 bg-amber-500/10 text-amber-100";
  }
  return "border-violet-400/40 bg-violet-500/10 text-violet-100";
}

export default function VerifiedProgrammeMapsPage() {
  const [programmeId, setProgrammeId] = useState(VERIFIED_PROGRAMMES[0].id);
  const [semesterLabel, setSemesterLabel] = useState(
    VERIFIED_PROGRAMMES[0].semesters[0].label,
  );
  const [moduleGroup, setModuleGroup] = useState("all");

  const programme =
    VERIFIED_PROGRAMMES.find((item) => item.id === programmeId) ??
    VERIFIED_PROGRAMMES[0];
  const semester =
    programme.semesters.find((item) => item.label === semesterLabel) ??
    programme.semesters[0];
  const groups = [...new Set(semester.modules.map((item) => item.type))];
  const visibleModules =
    moduleGroup === "all"
      ? semester.modules
      : semester.modules.filter((item) => item.type === moduleGroup);
  const publishedRows = programme.semesters.reduce(
    (total, item) => total + item.modules.length,
    0,
  );

  return (
    <main className="min-h-screen text-white p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <p className="mb-2 font-semibold uppercase tracking-wider text-cyan-300">
            Verified curriculum pilots
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">
            📚 Verified Module Maps
          </h1>
          <p className="mt-3 max-w-4xl text-lg text-gray-300">
            Explore official programme structures with published semesters,
            module codes, titles and credits.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/dashboard/grade-tracker"
              className="rounded-2xl bg-cyan-500 px-5 py-3 font-bold text-black hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            >
              Open my unofficial Grade Tracker
            </Link>
            <Link
              href="/dashboard/tertiary"
              className="rounded-2xl border border-white/20 px-5 py-3 font-semibold hover:border-cyan-400 hover:text-cyan-300"
            >
              Back to Tertiary Navigator
            </Link>
          </div>
        </header>

        <section className="mb-8 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-5 md:p-6 text-amber-50">
          <h2 className="font-bold">Read this before using a module map</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed">
            {VERIFIED_PROGRAMME_SOURCES.caveats.map((caveat) => (
              <li key={caveat}>• {caveat}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            Official source:{" "}
            <a
              href={VERIFIED_PROGRAMME_SOURCES.programmesPage}
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              Botho University Eswatini programmes
            </a>
            . Dataset retrieved {VERIFIED_PROGRAMME_SOURCES.retrievedDate};
            catalogue bundle last modified{" "}
            {VERIFIED_PROGRAMME_SOURCES.publicBundleLastModified}.
          </p>
        </section>

        <section
          aria-label="Programme and semester selection"
          className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="verified-programme"
                className="mb-2 block font-semibold"
              >
                Programme
              </label>
              <select
                id="verified-programme"
                value={programme.id}
                onChange={(event) => {
                  const next = VERIFIED_PROGRAMMES.find(
                    (item) => item.id === event.target.value,
                  );
                  if (next) {
                    setProgrammeId(next.id);
                    setSemesterLabel(next.semesters[0].label);
                    setModuleGroup("all");
                  }
                }}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
              >
                {VERIFIED_PROGRAMMES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="verified-group"
                className="mb-2 block font-semibold"
              >
                Show module group
              </label>
              <select
                id="verified-group"
                value={moduleGroup}
                onChange={(event) => setModuleGroup(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
              >
                <option value="all">All published rows</option>
                {groups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="mb-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-300">
            Botho University Eswatini · Official code {programme.code}
          </p>
          <h2 className="mt-1 text-3xl font-bold">{programme.name}</h2>
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-black/25 p-4">
              <p className="text-sm text-gray-400">Published duration</p>
              <p className="mt-1 text-xl font-bold">{programme.duration}</p>
            </div>
            <div className="rounded-2xl bg-black/25 p-4">
              <p className="text-sm text-gray-400">Declared total credits</p>
              <p className="mt-1 text-xl font-bold">{programme.totalCredits}</p>
            </div>
            <div className="rounded-2xl bg-black/25 p-4 sm:col-span-2">
              <p className="text-sm text-gray-400">
                Published required modules
              </p>
              <p className="mt-1 text-gray-100">
                {programme.totalRequiredModules ?? "Not stated"}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            {publishedRows} published module rows across{" "}
            {programme.semesters.length} semesters. Alternatives and tracks are
            included; not all rows are required for every student.
          </p>
          <a
            href={programme.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
          >
            Official programme page ↗
          </a>
        </section>

        <nav aria-label="Semesters" className="flex flex-wrap gap-2 mb-6">
          {programme.semesters.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setSemesterLabel(item.label);
                setModuleGroup("all");
              }}
              aria-pressed={item.label === semester.label}
              className={`rounded-xl px-4 py-2 font-semibold transition ${
                item.label === semester.label
                  ? "bg-cyan-500 text-black"
                  : "border border-white/15 bg-white/5 text-gray-200 hover:border-cyan-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                {semester.label}
              </h2>
              <p className="mt-1 text-gray-400">
                Showing {visibleModules.length} of {semester.modules.length}{" "}
                published rows
                {semester.officialModuleCredits !== null
                  ? ` · Officially declared semester module credits: ${semester.officialModuleCredits}`
                  : ""}
              </p>
            </div>
          </div>

          <ul className="space-y-4">
            {visibleModules.map((module) => (
              <li
                key={`${module.code}-${module.type}`}
                className="rounded-2xl border border-white/10 bg-black/20 p-5"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="font-semibold text-cyan-300">
                      {module.code}
                    </p>
                    <h3 className="mt-1 text-xl font-bold">{module.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <span
                      className={`rounded-full border px-3 py-1 text-sm font-semibold ${typeStyle(module.type)}`}
                    >
                      {module.type}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-gray-200">
                      {module.credits} credits
                    </span>
                  </div>
                </div>
                {(module.prerequisite || module.corequisite) && (
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-300">
                    {module.prerequisite && (
                      <p>Prerequisite: {module.prerequisite}</p>
                    )}
                    {module.corequisite && (
                      <p>Corequisite: {module.corequisite}</p>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
