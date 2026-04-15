"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Modal from "@/components/Modal";
import { SITE, HelpItem } from "@/config/site";

export default function HowIHelp() {
  const [active, setActive] = useState<HelpItem | null>(null);

  return (
    <section id="help" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white">كيف أساعدك</h2>
          <p className="mt-3 text-white/55 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
            5 خانات. كل خانة فيها زر تفاصيل يشرح الطريقة والنتيجة المتوقعة.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE.help.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass-card rounded-2xl p-6 flex flex-col"
            >
              <div className="text-white font-semibold text-lg">{h.title}</div>
              <div className="mt-2 text-sm text-white/60 leading-relaxed flex-1">
                {h.summary}
              </div>
              <div className="mt-5">
                <button
                  onClick={() => setActive(h)}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl glass-card text-white/75 hover:text-cyan-300"
                >
                  تفاصيل
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <Modal
          open={!!active}
          title={active?.title || ""}
          onClose={() => setActive(null)}
        >
          {active && (
            <div className="space-y-3">
              <div className="text-sm text-white/70 leading-relaxed">
                {active.summary}
              </div>
              <ul className="space-y-2 text-sm text-white/65 leading-relaxed">
                {active.details.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300/50" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}

