"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ESHEC_SOURCE,
  INSTITUTION_CATEGORIES,
  TERTIARY_INSTITUTIONS,
  type InstitutionCategory,
} from "@/lib/tertiary-institutions";

function statusStyle(status: string) {
  const value = status.toLowerCase();
  if (value.includes("suspended")) {
    return "border-red-400/40 bg-red-500/10 text-red-200";
  }
  if (value.includes("fully")) {
    return "border-green-400/40 bg-green-500/10 text-green-200";
  }
  if (value.includes("provisionally")) {
    return "border-amber-400/40 bg-amber-500/10 text-amber-100";
  }
  return "border-cyan-400/40 bg-cyan-500/10 text-cyan-100";
}

export default function TertiaryNavigatorPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<InstitutionCategory | "all">("all");

  const programmeCount = useMemo(
    () =>
      TERTIARY_INSTITUTIONS.reduce(
        (total, institution) => total + institution.programmes.length,
        0,
      ),
    [],
  );

  const filteredInstitutions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return TERTIARY_INSTITUTIONS.filter((institution) => {
      if (category !== "all" && institution.category !== category) {
        return false;
      }
      if (!query) {
        return true;
      }

      return (
        institution.name.toLowerCase().includes(query) ||
        institution.status.toLowerCase().includes(query) ||
        institution.programmes.some((programme) =>
          programme.toLowerCase().includes(query),
        )
      );
    });
  }, [search, category]);

  return (
    <main className="min-h-screen text-white p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <p className="mb-2 font-semibold uppercase tracking-wider text-cyan-300">
            Eswatini tertiary education directory
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">
            🎓 Tertiary Navigator
          </h1>
          <p className="mt-3 max-w-4xl text-lg text-gray-300">
            Search registered higher education institutions, colleges and
            their listed learning programmes across Eswatini.
          </p>
          <Link
            href="/dashboard/grade-tracker"
            className="mt-5 inline-block rounded-2xl bg-cyan-500 px-5 py-3 font-bold text-black hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            Open unofficial Grade Tracker
          </Link>
          <Link
            href="/dashboard/tertiary/programmes"
            className="mt-5 ml-3 inline-block rounded-2xl border border-cyan-400/40 px-5 py-3 font-semibold text-cyan-200 hover:bg-cyan-500/10 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            Browse verified module maps
          </Link>
        </header>

        <section
          aria-label="Directory source"
          className="mb-8 rounded-3xl border border-cyan-400/30 bg-cyan-500/10 p-5 md:p-6"
        >
          <h2 className="text-lg font-bold text-cyan-200">
            Official directory source
          </h2>
          <p className="mt-2 text-gray-200">
            Transcribed from the{" "}
            <a
              href={ESHEC_SOURCE.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
            >
              {ESHEC_SOURCE.title}
            </a>
            , {ESHEC_SOURCE.publisher}, updated {ESHEC_SOURCE.updated}.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            This is an informational directory, not an official integration
            or affiliation. Entries, accreditation status, availability and
            admission requirements can change. Confirm details with ESHEC
            and the institution before applying. A listing here does not
            guarantee that a programme is currently accepting students.
          </p>
        </section>

        <section
          aria-label="Directory summary and filters"
          className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6"
        >
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="rounded-2xl bg-black/25 p-4">
              <p className="text-3xl font-bold text-cyan-400">
                {TERTIARY_INSTITUTIONS.length}
              </p>
              <p className="text-gray-300">Listed institutions and centres</p>
            </div>
            <div className="rounded-2xl bg-black/25 p-4">
              <p className="text-3xl font-bold text-cyan-400">
                {programmeCount}
              </p>
              <p className="text-gray-300">Listed programme entries</p>
            </div>
            <div className="rounded-2xl bg-black/25 p-4">
              <p className="text-3xl font-bold text-cyan-400">
                {filteredInstitutions.length}
              </p>
              <p className="text-gray-300">Matching your filters</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="tertiary-search"
                className="mb-2 block font-semibold"
              >
                Search institutions, programmes or status
              </label>
              <input
                id="tertiary-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Try: nursing, IT, Eswatini, diploma..."
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
              />
            </div>
            <div>
              <label
                htmlFor="tertiary-category"
                className="mb-2 block font-semibold"
              >
                Institution category
              </label>
              <select
                id="tertiary-category"
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value as InstitutionCategory | "all",
                  )
                }
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
              >
                <option value="all">All categories</option>
                {INSTITUTION_CATEGORIES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(search || category !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
              className="mt-4 rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold hover:border-cyan-400 hover:text-cyan-300"
            >
              Clear filters
            </button>
          )}
        </section>

        <p className="sr-only" role="status" aria-live="polite">
          {filteredInstitutions.length} institutions found
        </p>

        {filteredInstitutions.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/20 bg-black/20 p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">No matching listings</h2>
            <p className="text-gray-300">
              Try a shorter search term or clear the category filter.
            </p>
          </div>
        ) : (
          <ul className="grid gap-6">
            {filteredInstitutions.map((institution) => {
              const categoryLabel =
                INSTITUTION_CATEGORIES.find(
                  (item) => item.id === institution.category,
                )?.label ?? institution.category;
              const query = search.trim().toLowerCase();
              const programmes = query
                ? institution.programmes.filter((programme) =>
                    programme.toLowerCase().includes(query),
                  )
                : institution.programmes;
              const shownProgrammes =
                query &&
                programmes.length === 0 &&
                institution.name.toLowerCase().includes(query)
                  ? institution.programmes
                  : programmes;

              return (
                <li
                  key={institution.id}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-cyan-300">
                        {categoryLabel}
                      </p>
                      <h2 className="text-2xl font-bold">
                        {institution.name}
                      </h2>
                    </div>
                    <span
                      className={`self-start shrink-0 rounded-full border px-3 py-1 text-sm font-semibold ${statusStyle(institution.status)}`}
                    >
                      {institution.status}
                    </span>
                  </div>

                  <h3 className="mt-5 mb-3 font-semibold text-gray-200">
                    Listed programmes ({shownProgrammes.length})
                  </h3>
                  <ul className="grid md:grid-cols-2 gap-x-8 gap-y-2 text-gray-300">
                    {shownProgrammes.map((programme) => (
                      <li key={programme} className="flex gap-2">
                        <span aria-hidden="true" className="text-cyan-400">
                          •
                        </span>
                        <span>{programme}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
