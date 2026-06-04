export default function BusinessPage() {
  return (
    <main className="min-h-screen text-white p-8">

      <h1 className="text-5xl font-bold mb-8">
        🏪 Business Registration
      </h1>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

        <div className="grid gap-4">

          <input
            placeholder="Business Name"
            className="bg-black/40 p-4 rounded-xl"
          />

          <input
            placeholder="Business Category"
            className="bg-black/40 p-4 rounded-xl"
          />

          <input
            placeholder="Business Location"
            className="bg-black/40 p-4 rounded-xl"
          />

          <button className="bg-cyan-500 text-black p-4 rounded-xl font-bold">
            Register Business
          </button>

        </div>

      </div>

    </main>
  );
}