"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const links = [
  { name: "Dashboard", href: "/dashboard", emoji: "🏠" },
  { name: "Register", href: "/register", emoji: "📝" },

  
  { name: "Customer Portal", href: "/dashboard/customer", emoji: "👤" },
  { name: "Business Portal", href: "/dashboard/business", emoji: "🏪" },
  { name: "Landlord Portal", href: "/dashboard/landlord", emoji: "🏠" },
  { name: "Driver Portal", href: "/dashboard/driver", emoji: "🚖" },

  { name: "AI Assistant", href: "/dashboard/assistant", emoji: "🤖" },
  { name: "Ride Services", href: "/dashboard/ride", emoji: "🚖" },
  { name: "Food Delivery", href: "/dashboard/food", emoji: "🍔" },
  { name: "Rentals", href: "/dashboard/rentals", emoji: "🏘" },
  { name: "Marketplace", href: "/dashboard/shopping", emoji: "🛒" },
{ name: "Emergency", href: "/dashboard/emergency", emoji: "🚨" },
{ name: "Accessibility", href: "/dashboard/accessibility", emoji: "♿" },
{ name: "Accessibility Center", href: "/dashboard/accessibility-center", emoji: "♿" },
{ name: "Translation", href: "/dashboard/translation", emoji: "🌍" },
{ name: "Sign Translator", href: "/dashboard/sign-translator", emoji: "🤟" },
{ name: "Learning Hub", href: "/dashboard/learning-hub", emoji: "🎓" },
{ name: "Student Portal", href: "/dashboard/student", emoji: "🎓" },
{ name: "Study Guru", href: "/dashboard/studyguru", emoji: "🎓" },
{ name: "Study Planner", href: "/dashboard/study-planner", emoji: "📅" },
{ name: "Exam Generator", href: "/dashboard/exam-generator", emoji: "📝" },
{ name: "Settings", href: "/dashboard/settings", emoji: "⚙️" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="xl:hidden fixed top-6 left-6 z-50 bg-cyan-500 text-black px-4 py-3 rounded-xl font-bold shadow-xl"
      >
        ☰
      </button>

      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 z-40 xl:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed xl:sticky top-0 left-0 z-50
          w-[300px] min-h-screen
          bg-white/5 backdrop-blur-xl
          border-r border-white/10 p-6
          transform transition-transform duration-300

          ${open ? "translate-x-0" : "-translate-x-full"}
          xl:translate-x-0
        `}
      >
        {/* CLOSE BUTTON MOBILE */}
        <div className="flex justify-between items-center mb-8 xl:hidden">
          <h2 className="text-2xl font-bold text-cyan-400">
            Menu
          </h2>

          <button
            onClick={() => setOpen(false)}
            className="text-2xl"
          >
            ✕
          </button>
        </div>

       <motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  className="flex justify-center mb-10"
>
  <Image
  src="/logo.png"
  alt="Commune Bridge"
  width={280}
  height={280}
  priority
  className="w-full max-w-[260px] h-auto"
/>
</motion.div>

        <div className="flex flex-col gap-4">
          {links.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 bg-zinc-900/70 hover:bg-cyan-500 hover:text-black transition-all duration-300 px-5 py-4 rounded-2xl border border-zinc-800 text-lg font-medium"
              >
                <span className="text-2xl">
                  {link.emoji}
                </span>

                {link.name}
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-auto bg-gradient-to-br from-cyan-600 to-blue-700 rounded-3xl p-6 shadow-2xl"
        >
          <h2 className="text-2xl font-bold mb-3">
            Smart Community AI
          </h2>

          <p className="text-gray-100 leading-relaxed">
            AI-powered accessibility, emergency response,
            navigation and communication ecosystem.
          </p>
        </motion.div>
      </aside>
    </>
  );
}