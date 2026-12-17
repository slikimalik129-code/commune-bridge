import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-indigo-900/20 blur-3xl"></div>

        <div className="relative z-10 max-w-6xl">

          <Image
            src="/logo.png"
            alt="Commune Bridge"
            width={500}
            height={500}
            priority
            className="mx-auto mb-8 w-full max-w-[380px] h-auto"
          />

          <h1 className="text-5xl md:text-8xl font-extrabold mb-8">
            Connecting Communities Through
            <span className="text-cyan-400"> Intelligent Technology</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12">
            Commune Bridge is an accessibility-first community platform
            in development. Our secure Study Planner is live, while the
            wider range of services below are planned or still prototypes.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <Link
              href="/dashboard"
              className="bg-cyan-500 hover:bg-cyan-400 text-black px-10 py-5 rounded-2xl font-bold text-xl transition"
            >
              Enter Platform
            </Link>

            <Link
              href="/dashboard/study-planner"
              className="border border-cyan-500 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-cyan-500 hover:text-black transition"
            >
              Open Study Planner
            </Link>

            <Link
  href="/login"
  className="bg-green-500 hover:bg-green-400 text-black px-10 py-5 rounded-2xl font-bold text-xl transition"
>
  Create an account
</Link>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-5xl font-bold text-center mb-16">
          Our Vision: One Platform. Multiple Services.
        </h2>
        <p className="text-center text-gray-400 text-lg max-w-3xl mx-auto mb-12">
          These are the service areas we intend to build. Only the secure
          Study Planner is live today; the others are prototypes or planned.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">♿ Accessibility</h3>
            <p className="text-gray-400">
              Planned inclusive communication tools and accessible services.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🚖 Smart Mobility</h3>
            <p className="text-gray-400">
              Planned ride requests, navigation and local transport connections.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🏘 Housing</h3>
            <p className="text-gray-400">
              Planned rental discovery to help tenants and landlords connect.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🍔 Food Delivery</h3>
            <p className="text-gray-400">
              Planned food ordering from local restaurants and vendors.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🌍 Translation</h3>
            <p className="text-gray-400">
              Planned multilingual communication tools. Accuracy and local
              language support must be validated before launch.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🚨 Emergency</h3>
            <p className="text-gray-400">
              Planned accessible emergency information. No dispatch or SOS
              service is live on Commune Bridge.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}
