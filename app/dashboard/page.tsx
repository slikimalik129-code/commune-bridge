"use client";

/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const services = [
    {
      title: "AI Assistant",
      description: "Prototype assistant screen. Live AI chat is not connected yet.",
      link: "/dashboard/assistant",
      emoji: "🤖",
    },
    {
      title: "Ride Services",
      description: "Prototype ride-request screen. No drivers or live tracking are connected.",
      link: "/dashboard/ride",
      emoji: "🚖",
    },
    {
      title: "Food Delivery",
      description: "Sample menus and ordering screen. Online ordering is not active.",
      link: "/dashboard/food",
      emoji: "🍔",
    },
    {
      title: "Rentals",
      description: "Prototype rental hub with sample listings. Real listings and applications are not live.",
      link: "/dashboard/rentals",
      emoji: "🏘",
    },
    {
      title: "Emergency",
      description: "Prototype information screen only. No emergency services are contacted.",
      link: "/dashboard/emergency",
      emoji: "🚨",
    },
    {
      title: "Accessibility",
      description: "Prototype accessibility and communication tools. Many features are planned.",
      link: "/dashboard/accessibility",
      emoji: "♿",
    },
    {
      title: "Translation",
      description: "Prototype translation interface. Live translation is not connected.",
      link: "/dashboard/translation",
      emoji: "🌍",
    },
    {
      title: "Marketplace",
      description: "Prototype marketplace with sample businesses. Payments are not active.",
      link: "/dashboard/shopping",
      emoji: "🛒",
    },
  ];

  return (
    <main className="min-h-screen text-white overflow-hidden">

      {/* HERO */}
      <section className="relative px-6 md:px-10 py-24">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/30 via-blue-700/20 to-indigo-900/30 blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >

            <div className="inline-block px-5 py-2 rounded-full bg-cyan-500/20 border border-cyan-400 mb-8">
              Smart Community Ecosystem
            </div>

           <div className="mb-8">
  <Image
    src="/logo.png"
    alt="Commune Bridge"
    width={450}
    height={450}
    priority
    className="w-full max-w-[420px] h-auto"
  />
</div>

            <p className="text-2xl text-gray-300 max-w-4xl leading-relaxed mb-12">

              An accessibility-first community platform in development.
              Our secure Study Planner is live. Other services shown here
              are prototypes while we build them carefully.

            </p>

            <div className="flex flex-wrap gap-5">

              <Link
                href="/dashboard/study-planner"
                className="bg-cyan-500 hover:bg-cyan-400 transition px-8 py-4 rounded-2xl text-lg font-bold text-black"
              >
                Open Study Planner
              </Link>

              <a
                href="#services"
                className="bg-red-600 hover:bg-red-500 transition px-8 py-4 rounded-2xl text-lg font-bold"
              >
                Explore prototype services
              </a>

            </div>

          </motion.div>

         <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  className="hidden lg:block"
>

  <img
    src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a"
    alt="Smart City"
    className="rounded-[40px] shadow-2xl border border-white/10"
  />

</motion.div> 

        </div>

      </section>

      {/* PLATFORM STATUS */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">

        <h2 className="text-2xl font-bold mb-2">Platform status</h2>
        <p className="text-gray-400 mb-6">
          What is live today and what is still being developed.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            {
              value: "Live",
              label: "Secure Study Planner — create an account to save private tasks.",
            },
            {
              value: "Prototype",
              label: "Learning and service screens you can explore today.",
            },
            {
              value: "Planned",
              label: "Integrated transport, food ordering, payments and partner services.",
            },
            {
              value: "In development",
              label: "Accessibility, translation and local-language resources.",
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-3xl font-extrabold text-cyan-400 mb-4">
                {stat.value}
              </h3>
              <p className="text-gray-300 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>

      </section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">

        <div className="flex justify-between items-center mb-12">

          <div>

            <h2 className="text-5xl font-extrabold mb-3">
              Smart Services
            </h2>

            <p className="text-gray-400 text-lg">
              Explore the prototype features being built
            </p>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >

              <Link
                href={service.link}
                className="group block bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 shadow-2xl h-full"
              >

                <div className="text-4xl md:text-6xl mb-7">
                  {service.emoji}
                </div>

                <h3 className="text-3xl font-bold mb-4 group-hover:text-cyan-400 transition">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed text-lg">
                  {service.description}
                </p>

              </Link>

            </motion.div>
          ))}

        </div>

      </section>

      {/* SMART MAP */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">

        <div className="flex justify-between items-center mb-10">

          <div>

            <h2 className="text-5xl font-extrabold mb-3">
              Smart Community Map
            </h2>

            <p className="text-gray-400 text-lg">
              Concept image only — navigation is not live
            </p>

          </div>

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] overflow-hidden shadow-2xl"
        >

          <img
  src="https://images.unsplash.com/photo-1524661135-423995f22d0b"
  alt="Illustrative map concept — not a live map"
  className="w-full h-full object-cover"
/>

        </motion.div>

      </section>

      {/* EXAMPLE ACTIVITY */}

<section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">

  <div className="flex justify-between items-center mb-10">

    <div>

      <h2 className="text-5xl font-extrabold mb-3">
        Example Activity
      </h2>

      <p className="text-gray-400 text-lg">
        Illustrative interface states only — these are not live events
      </p>

    </div>

  </div>

  <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-cyan-400 transition-all">

  <h2 className="text-3xl mb-3">
    🎓
  </h2>

  <h3 className="text-xl font-bold text-cyan-400 mb-2">
    Study Guru
  </h3>

  <p className="text-gray-300 mb-4">
    Explore study techniques, starter flashcards, a focus timer and
    local revision prompts. Features still in development are labelled.
  </p>

  <a
    href="/dashboard/studyguru"
    className="inline-block bg-cyan-500 text-black px-4 py-2 rounded-xl font-bold"
  >
    Open Study Guru
  </a>

</div>

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7">

      <div className="flex items-center gap-4 mb-5">

        <h3 className="text-2xl font-bold">
          Ride Request
        </h3>

      </div>

      <p className="text-gray-400 text-lg">
        Example only — no driver has been assigned or contacted.
      </p>

    </div>

    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7">

      <div className="flex items-center gap-4 mb-5">

        <h3 className="text-2xl font-bold">
          Emergency Information
        </h3>

      </div>

      <p className="text-gray-400 text-lg">
        Demo only — no emergency services have been contacted.
      </p>

    </div>

    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7">

      <div className="flex items-center gap-4 mb-5">

        <h3 className="text-2xl font-bold">
          Translation Prototype
        </h3>

      </div>

      <p className="text-gray-400 text-lg">
        Example only — live translation is not active.
      </p>

    </div>

  </div>

</section>

<section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">

  <div className="bg-white/5 border border-white/10 rounded-3xl p-10">

    <h2 className="text-4xl font-bold mb-4">
      Founder Vision
    </h2>

    <p className="text-xl text-gray-300 leading-relaxed">
      Commune Bridge is being built to connect communities through
      accessibility, learning, transportation, housing, emergency
      information and local commerce.

      Our vision is to build a leading African smart community
      super app, starting with secure and useful learning tools.
    </p>

  </div>

</section>

      {/* FOOTER */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">

        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-[40px] p-12 shadow-2xl">

          <h2 className="text-5xl font-extrabold mb-6">
            Future Of Smart Communities
          </h2>

          <p className="text-xl text-gray-100 max-w-4xl leading-relaxed mb-10">

            We are working toward one connected ecosystem while
            clearly separating live features from prototypes and plans.

          </p>

          <div className="flex flex-wrap gap-5">

            <Link
              href="/dashboard/study-planner"
              className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-bold"
            >
              Open Study Planner
            </Link>

            <Link
              href="/register"
              className="bg-black/30 backdrop-blur-xl border border-white/20 px-8 py-4 rounded-2xl text-lg font-bold"
            >
              Explore prototype portals
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
