export default function TranslationPage() {
  return (
    <main className="min-h-screen text-white p-6 md:p-10">

      <div className="max-w-6xl mx-auto">

        <div className="bg-gradient-to-r from-cyan-600 to-indigo-700 rounded-[40px] p-6 md:p-10 mb-10">

          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Translation Prototype
          </h1>

          <p className="text-xl text-gray-100">
            A preview of the multilingual communication tools we intend
            to build. Translation is not live yet.
          </p>

        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-8">

          <div className="rounded-3xl border border-amber-400/30 bg-amber-500/10 p-5 mb-8 text-amber-100">
            This screen does not translate text. Live language services
            have not been connected, and translation accuracy in English,
            SiSwati and other languages must be validated before launch.
          </div>

          <h2 className="text-3xl font-bold mb-4">
            Planned experience
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-zinc-900 rounded-3xl p-6">
              <h3 className="text-2xl font-semibold mb-3">
                Text input
              </h3>
              <p className="text-gray-400">
                People will be able to enter text using an accessible
                on-screen keyboard or supported voice input.
              </p>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6">
              <h3 className="text-2xl font-semibold mb-3">
                Translation output
              </h3>
              <p className="text-gray-400">
                Clear, reviewed translations will appear here once a
                suitable service is integrated and tested.
              </p>
            </div>

          </div>

          <p className="mt-8 text-gray-300">
            Need to study today? Visit the live{" "}
            <a
              href="/dashboard/study-planner"
              className="font-semibold text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
            >
              secure Study Planner
            </a>
            .
          </p>

        </div>

      </div>

    </main>
  );
}
