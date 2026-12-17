export default function BusinessPage() {
  return (
    <main className="min-h-screen text-white p-8">

      <h1 className="text-5xl font-bold mb-8">
        🏪 Business Portal — Prototype
      </h1>
      <p className="mb-8 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-amber-100">
        Preview only. Business registration is not active and nothing is saved.
      </p>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

        <div className="grid gap-4">

          <input
            disabled
            placeholder="Business Name"
            className="bg-black/40 p-4 rounded-xl disabled:opacity-60"
          />

          <input
            disabled
            placeholder="Business Category"
            className="bg-black/40 p-4 rounded-xl disabled:opacity-60"
          />

          <input
            disabled
            placeholder="Business Location"
            className="bg-black/40 p-4 rounded-xl disabled:opacity-60"
          />

          <button type="button" disabled className="bg-zinc-700 text-gray-300 p-4 rounded-xl font-bold cursor-not-allowed">
            Business registration unavailable
          </button>

        </div>

      </div>

    </main>
  );
}
