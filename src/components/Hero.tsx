"use client";

import { motion } from "framer-motion";
import { ArrowDown, PlayCircle, Layers3, MessageCircle, Sparkles } from "lucide-react";
import { SITE } from "@/config/site";

const pills = [
  { icon: Sparkles, label: "سريع التعلّم" },
  { icon: Layers3, label: "n8n (متوسط)" },
  { icon: PlayCircle, label: "فيديوهات/محتوى" },
  { icon: MessageCircle, label: "بوتات (PoC)" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16"
    >
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-3xl md:text-5xl lg:text-6xl font-bold text-center bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent max-w-4xl leading-tight"
      >
        {SITE.headline}
      </motion.h1>

      {/* Bio */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-6 text-base md:text-lg text-white/60 text-center max-w-2xl leading-relaxed"
      >
        {SITE.subheadline}
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          className="btn-3d"
          onClick={() =>
            document.getElementById("proof")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          شاهد الأعمال
        </button>

        <button
          className="inline-flex items-center justify-center px-6 py-4 rounded-xl glass-card text-white/80 hover:text-cyan-300"
          onClick={() =>
            document.getElementById("help")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          كيف أساعدك
        </button>

        <button
          className="inline-flex items-center justify-center px-6 py-4 rounded-xl glass-card text-white/80 hover:text-cyan-300"
          onClick={() => {
            // Ensure widget is visible; it defaults open, but scroll helps UX.
            window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
          }}
        >
          افتح الدردشة
        </button>
      </motion.div>

      {/* Pills */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-16 flex flex-wrap items-center justify-center gap-3 w-full max-w-4xl"
      >
        {pills.map((p, i) => (
          <motion.div
            key={p.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
            className="glass-card rounded-full px-4 py-2 inline-flex items-center gap-2"
          >
            <p.icon className="w-4 h-4 text-cyan-300/80" />
            <div className="text-sm text-white/75">{p.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="mt-12 animate-bounce"
      >
        <ArrowDown className="text-white/30 w-6 h-6" />
      </motion.div>
    </section>
  );
}
