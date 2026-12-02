"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import CommandPalette from "@/components/CommandPalette";

const navLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "من أنا", href: "#about" },
  { label: "المشاريع", href: "#work" },
  { label: "المهارات", href: "#skills" },
  { label: "المختبر", href: "#lab" },
  { label: "منصاتي", href: "#platforms" },
  { label: "استراحة", href: "#pause" },
  { label: "التواصل", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="fixed left-1/2 top-3 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2"
        aria-label="التنقل الرئيسي"
      >
        <div className="glass flex items-center justify-between rounded-2xl px-4 py-3 md:px-5">
          <a href="#hero" className="flex items-center gap-2" aria-label="ATR - الرئيسية">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/[0.08] text-xs font-black text-cyan-200">A</span>
            <span className="text-base font-bold tracking-[0.12em] text-white">ATR<span className="text-cyan-300">.</span></span>
          </a>

          <div className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-xs text-white/55 transition hover:text-cyan-200">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <CommandPalette />
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="rounded-xl border border-white/10 p-2 text-white/65 hover:border-cyan-300/25 hover:text-cyan-200 lg:hidden"
              aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
            <a href="#work" className="hidden items-center gap-2 rounded-xl bg-cyan-300 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-200 sm:inline-flex">
              استكشف المشاريع <Sparkles size={14} />
            </a>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass mt-2 grid grid-cols-2 gap-2 rounded-2xl p-3 lg:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm text-white/65 transition hover:bg-white/[0.05] hover:text-cyan-200"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
