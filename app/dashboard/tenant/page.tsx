export default function TenantPage() {
  return (
    <main className="min-h-screen text-white p-8">

      <h1 className="text-5xl font-bold mb-8">
        🔑 Tenant Portal
      </h1>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl font-bold mb-6">
          Rental Application
        </h2>

        <div className="grid gap-4">

          <input
            placeholder="Full Name"
            className="bg-black/40 p-4 rounded-xl"
          />

          <input
            placeholder="Phone Number"
            className="bg-black/40 p-4 rounded-xl"
          />

          <input
            placeholder="Preferred Location"
            className="bg-black/40 p-4 rounded-xl"
          />

          <button className="bg-cyan-500 text-black p-4 rounded-xl font-bold">
            Submit Application
          </button>

        </div>

      </div>

    </main>
  );
}