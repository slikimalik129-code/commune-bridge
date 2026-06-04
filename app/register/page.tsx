import Link from "next/link";

export default function RegisterPage() {
  const roles = [
    {
      title: "Customer",
      icon: "👤",
      link: "/dashboard/customer",
      description: "Access rides, rentals, food delivery and services.",
    },
    {
      title: "Business Owner",
      icon: "🏪",
      link: "/dashboard/business",
      description: "List products, services and receive orders.",
    },
    {
      title: "Landlord",
      icon: "🏠",
      link: "/dashboard/landlord",
      description: "Advertise and manage rental properties.",
    },
    {
      title: "Driver",
      icon: "🚖",
      link: "/dashboard/driver",
      description: "Accept rides and delivery requests.",
    },
  ];

  return (
    <main className="min-h-screen text-white p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-6xl font-extrabold mb-4">
          Join Commune Bridge
        </h1>

        <p className="text-xl text-gray-400 mb-12">
          Choose how you want to use the platform.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {roles.map((role) => (
            <Link
              key={role.title}
              href={role.link}
              className="bg-white/5 border border-white/10 rounded-3xl p-10 hover:border-cyan-400 transition"
            >
              <div className="text-6xl mb-6">
                {role.icon}
              </div>

              <h2 className="text-3xl font-bold mb-4">
                {role.title}
              </h2>

              <p className="text-gray-400">
                {role.description}
              </p>
            </Link>
          ))}

        </div>
      </div>
    </main>
  );
}