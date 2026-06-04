export default function MarketplacePage() {
  const businesses = [
    {
      name: "Mbabane Electronics",
      category: "Technology",
    },
    {
      name: "Ezulwini Pharmacy",
      category: "Healthcare",
    },
    {
      name: "Smart Accessibility Store",
      category: "Accessibility",
    },
    {
      name: "Manzini Groceries",
      category: "Retail",
    },
  ];

  return (
    <main className="min-h-screen text-white p-8">

      <h1 className="text-5xl font-bold mb-8">
        🛒 Marketplace
      </h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        {businesses.map((business) => (
          <div
            key={business.name}
            className="bg-white/5 border border-white/10 rounded-3xl p-6"
          >
            <h2 className="text-2xl font-bold mb-2">
              {business.name}
            </h2>

            <p className="text-gray-400">
              {business.category}
            </p>
          </div>
        ))}

      </div>

    </main>
  );
}