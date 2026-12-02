"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpLeft, Braces, BrainCircuit, ShieldCheck, Sparkles } from "lucide-react";
import { SITE } from "@/config/site";

const focusAreas = [
  { icon: BrainCircuit, label: "AI Systems" },
  { icon: Braces, label: "Software" },
  { icon: ShieldCheck, label: "Cybersecurity" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[92vh] items-center px-4 pb-20 pt-32 md:min-h-screen">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 text-xs text-cyan-100/80"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.7)]" />
            ATR / DIGITAL SYSTEMS LAB
            <Sparkles size={13} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="max-w-3xl text-4xl font-black leading-[1.35] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {SITE.headline}
            <span className="mt-2 block bg-gradient-to-l from-cyan-200 via-blue-300 to-fuchsia-300 bg-clip-text text-transparent">
              التقنية يجب أن تعمل، لا أن تبدو مثيرة فقط.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-7 max-w-2xl text-sm leading-8 text-white/55 md:text-base"
          >
            {SITE.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#work" className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200">
              تصفح المشاريع <ArrowUpLeft size={17} />
            </a>
            <a href="#lab" className="rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3.5 text-sm text-white/70 transition hover:border-white/25 hover:text-white">
              استكشف المختبر
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 flex flex-wrap gap-3"
          >
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <span key={area.label} className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-xs text-white/45">
                  <Icon size={14} className="text-cyan-200/70" />
                  {area.label}
                </span>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: -16 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/15 via-transparent to-fuchsia-400/15 blur-2xl" />
          <div className="glass relative overflow-hidden rounded-[2rem] p-5 md:p-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2 text-xs text-white/55">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                SYSTEM / OVERVIEW
              </div>
              <span className="text-[10px] tracking-[0.2em] text-white/25">ATR_02</span>
            </div>
            <div className="mt-6 space-y-3 font-mono text-xs">
              <div className="text-white/30">// build a useful system</div>
              <div className="rounded-xl border border-white/[0.08] bg-slate-950/45 p-4">
                <div className="text-fuchsia-200">const <span className="text-cyan-100">system</span> = {"{"}</div>
                <div className="py-2 pr-4 text-white/65">
                  <div><span className="text-emerald-200">purpose</span>: "solve a real problem",</div>
                  <div><span className="text-emerald-200">models</span>: "select by task",</div>
                  <div><span className="text-emerald-200">security</span>: "least privilege",</div>
                  <div><span className="text-emerald-200">feedback</span>: "test and improve"</div>
                </div>
                <div className="text-fuchsia-200">{"}"};</div>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                <span className="text-white/40">Build status</span>
                <span className="inline-flex items-center gap-2 text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Experimenting</span>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2">
              <div className="h-1 rounded-full bg-cyan-300/65" />
              <div className="h-1 rounded-full bg-blue-300/45" />
              <div className="h-1 rounded-full bg-fuchsia-300/45" />
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-200/20 bg-[#0d1525] text-cyan-200 shadow-xl">
            <Sparkles size={20} />
          </div>
        </motion.div>
      </div>
      <a href="#about" aria-label="انتقل إلى قسم من أنا" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/25 transition hover:text-cyan-200">
        <ArrowDown className="animate-bounce" size={20} />
      </a>
    </section>
  );
}
