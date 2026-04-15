"use client";

import { motion } from "framer-motion";
import { Braces, Bug, Camera, Check, Flame, Workflow as WorkflowIcon } from "lucide-react";

const steps = [
  {
    icon: Flame,
    title: "فكرة / طلب عميل",
    desc: "نحدد الهدف بشكل بسيط وواضح.",
  },
  {
    icon: WorkflowIcon,
    title: "تحليل",
    desc: "أعطيه لـ Google AI Studio أو نموذج مناسب ليفهم ويقترح خطوات.",
  },
  {
    icon: Braces,
    title: "JSON",
    desc: "ينتج هيكلة/إعدادات (مثلا JSON) أبدأ منها بسرعة.",
  },
  {
    icon: Check,
    title: "n8n",
    desc: "أنسخ لـ n8n ثم أعدّل المفاتيح/التوكنز/البيانات حسب الواقع.",
  },
  {
    icon: Camera,
    title: "لقطة شاشة",
    desc: "لو يظهر خطأ: Screenshot ثم تحليل المشكلة بسرعة.",
  },
  {
    icon: Bug,
    title: "إصلاح + تحسين",
    desc: "أصلح وأضيف أفكاري وتعديلات حسب النتيجة المطلوبة.",
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white">طريقة عملي</h2>
          <p className="mt-3 text-white/55 text-sm md:text-base">
            من الفكرة إلى تسليم PoC سريع ثم تطوير تدريجي.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <s.icon className="text-cyan-300/80" size={20} />
                </div>
                <div className="text-white font-semibold">{s.title}</div>
              </div>
              <div className="mt-3 text-sm text-white/60 leading-relaxed">{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

