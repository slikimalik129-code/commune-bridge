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
            Commune Bridge is an AI-powered smart community platform
            combining accessibility, transportation, housing, food delivery,
            emergency response, translation and local commerce into one
            connected ecosystem.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <Link
              href="/dashboard"
              className="bg-cyan-500 hover:bg-cyan-400 text-black px-10 py-5 rounded-2xl font-bold text-xl transition"
            >
              Enter Platform
            </Link>

            <Link
              href="/dashboard/assistant"
              className="border border-cyan-500 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-cyan-500 hover:text-black transition"
            >
              Try AI Assistant
            </Link>

            <Link
  href="/register"
  className="bg-green-500 hover:bg-green-400 text-black px-10 py-5 rounded-2xl font-bold text-xl transition"
>
  Join Commune Bridge
</Link>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-5xl font-bold text-center mb-16">
          One Platform. Multiple Services.
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">♿ Accessibility</h3>
            <p className="text-gray-400">
              Communication tools and inclusive services for people with disabilities.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🚖 Smart Mobility</h3>
            <p className="text-gray-400">
              Ride requests, navigation and local transportation services.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🏘 Housing</h3>
            <p className="text-gray-400">
              Rental marketplace connecting tenants and landlords.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🍔 Food Delivery</h3>
            <p className="text-gray-400">
              Order meals from nearby restaurants and vendors.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🌍 Translation</h3>
            <p className="text-gray-400">
              Real-time multilingual communication powered by AI.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h3 className="text-3xl font-bold mb-4">🚨 Emergency</h3>
            <p className="text-gray-400">
              Fast emergency assistance and smart SOS response systems.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}