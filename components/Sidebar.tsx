"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const sections = [
  {
    title: "Core",
    links: [
      { name: "Dashboard", href: "/dashboard", emoji: "🏠" },
      { name: "AI Assistant", href: "/dashboard/assistant", emoji: "🤖" },
      { name: "Emergency", href: "/dashboard/emergency", emoji: "🚨" },
    ],
  },

  {
    title: "Education",
    links: [
      { name: "Study Guru", href: "/dashboard/studyguru", emoji: "📚" },
      { name: "Learning Hub", href: "/dashboard/learning-hub", emoji: "🎓" },
      { name: "Student Portal", href: "/dashboard/student", emoji: "👨‍🎓" },
      { name: "Study Planner", href: "/dashboard/study-planner", emoji: "📝" },
      { name: "Tertiary Navigator", href: "/dashboard/tertiary", emoji: "🎓" },
      { name: "Grade Tracker", href: "/dashboard/grade-tracker", emoji: "🧮" },
      { name: "Verified Module Maps", href: "/dashboard/tertiary/programmes", emoji: "📚" },
      { name: "Exam Generator", href: "/dashboard/exam-generator", emoji: "📖" },
    ],
  },

  {
    title: "Services",
    links: [
      { name: "Ride Services", href: "/dashboard/ride", emoji: "🚖" },
      { name: "Food Delivery", href: "/dashboard/food", emoji: "🍔" },
      { name: "Rentals", href: "/dashboard/rentals", emoji: "🏘" },
      { name: "Marketplace", href: "/dashboard/shopping", emoji: "🛒" },
    ],
  },

  {
    title: "Business",
    links: [
      { name: "Business Portal", href: "/dashboard/business", emoji: "🏢" },
      { name: "Customer Portal", href: "/dashboard/customer", emoji: "👤" },
      { name: "Driver Portal", href: "/dashboard/driver", emoji: "🚗" },
      { name: "Landlord Portal", href: "/dashboard/landlord", emoji: "🏠" },
      { name: "Tenant Portal", href: "/dashboard/tenant", emoji: "🔑" },
    ],
  },

  {
    title: "Accessibility",
    links: [
      { name: "Accessibility Center", href: "/dashboard/accessibility-center", emoji: "♿" },
      { name: "Sign Translator", href: "/dashboard/sign-translator", emoji: "👐" },
      { name: "Translation", href: "/dashboard/translation", emoji: "🌍" },
    ],
  },

  {
    title: "Account",
    links: [
      { name: "Profile", href: "/dashboard/profile", emoji: "👤" },
      { name: "Settings", href: "/dashboard/settings", emoji: "⚙️" },
    ],
  },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="dashboard-sidebar"
        className="xl:hidden fixed top-5 left-5 z-[100] bg-cyan-500 text-black px-4 py-3 rounded-xl font-bold shadow-xl"
      >
        ☰
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/70 z-40 xl:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        id="dashboard-sidebar"
        className={`
          fixed xl:sticky top-0 left-0 z-50
          w-[300px] h-screen
          overflow-y-auto
          bg-white/5 backdrop-blur-xl
          border-r border-white/10 p-6
          transform transition-transform duration-300

          ${open ? "translate-x-0" : "-translate-x-full"}
          xl:translate-x-0
        `}
      >
        <div className="flex justify-between items-center mb-6 xl:hidden">
          <h2 className="text-2xl font-bold text-cyan-400">
            Menu
          </h2>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="text-3xl"
          >
            ✕
          </button>
        </div>

        <div className="text-center mb-8">
          <Image
            src="/logo.png"
            alt="Commune Bridge"
            width={180}
            height={180}
            className="mx-auto mb-4"
            priority
          />

          <h1 className="text-3xl font-extrabold text-cyan-400">
            Commune Bridge
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Smart Community Super App
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-cyan-400 text-sm uppercase tracking-wider font-bold mb-3">
                {section.title}
              </h3>

              <div className="space-y-3">
                {section.links.map((link) => (
                  <motion.div
                    key={link.name}
                    whileHover={{ x: 5 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="
                        flex items-center gap-4
                        bg-zinc-900/70
                        hover:bg-cyan-500
                        hover:text-black
                        transition-all duration-300
                        px-5 py-4
                        rounded-2xl
                        border border-zinc-800
                      "
                    >
                      <span className="text-2xl">
                        {link.emoji}
                      </span>

                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-3xl p-6 shadow-2xl">
          <h2 className="text-2xl font-bold mb-3">
            Founder Vision
          </h2>

          <p className="text-gray-100 leading-relaxed text-sm">
            Building Africa&apos;s leading Smart Community Super App through
            accessibility, education, transportation, housing,
            AI communication and local commerce.
          </p>
        </div>
      </aside>
    </>
  );
}
