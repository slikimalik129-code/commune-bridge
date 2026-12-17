export default function TenantPage() {
  return (
    <main className="min-h-screen text-white p-8">

      <h1 className="text-5xl font-bold mb-8">
        🔑 Tenant Portal — Prototype
      </h1>
      <p className="mb-8 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-amber-100">
        Preview only. Rental applications are not active and nothing is sent or saved.
      </p>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl font-bold mb-6">
          Rental Application
        </h2>

        <div className="grid gap-4">

          <input
            disabled
            placeholder="Full Name"
            className="bg-black/40 p-4 rounded-xl disabled:opacity-60"
          />

          <input
            disabled
            placeholder="Phone Number"
            className="bg-black/40 p-4 rounded-xl disabled:opacity-60"
          />

          <input
            disabled
            placeholder="Preferred Location"
            className="bg-black/40 p-4 rounded-xl disabled:opacity-60"
          />

          <button type="button" disabled className="bg-zinc-700 text-gray-300 p-4 rounded-xl font-bold cursor-not-allowed">
            Applications unavailable
          </button>

        </div>

      </div>

    </main>
  );
}
