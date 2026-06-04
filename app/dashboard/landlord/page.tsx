export default function LandlordPage() {
  return (
    <main className="min-h-screen text-white p-8">
      <h1 className="text-5xl font-bold mb-8">
        🏠 Landlord Portal
      </h1>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl font-bold mb-6">
          Register Property
        </h2>

        <div className="grid gap-4">

          <input
            placeholder="Property Name"
            className="bg-black/40 p-4 rounded-xl"
          />

          <input
            placeholder="Location"
            className="bg-black/40 p-4 rounded-xl"
          />

          <input
            placeholder="Monthly Rent"
            className="bg-black/40 p-4 rounded-xl"
          />

          <button className="bg-cyan-500 text-black p-4 rounded-xl font-bold">
            Add Property
          </button>

        </div>

      </div>
    </main>
  );
}