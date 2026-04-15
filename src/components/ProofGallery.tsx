"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Copy, Play, Image as ImageIcon, Sparkles } from "lucide-react";
import Modal from "@/components/Modal";
import { SITE, ProofItem } from "@/config/site";

function badge(text: string) {
  return (
    <span className="inline-flex items-center rounded-full px-3 py-1 text-xs bg-white/5 border border-white/10 text-white/70">
      {text}
    </span>
  );
}

export default function ProofGallery() {
  const items = useMemo(() => SITE.proof, []);
  const [active, setActive] = useState<ProofItem | null>(null);

  const copy = async (text?: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard failures (permissions).
    }
  };

  return (
    <section id="proof" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white">الأعمال والأدلة</h2>
          <p className="mt-3 text-white/55 text-sm md:text-base">
            فيديوهين + صورتين. كل بطاقة فيها تفاصيل: النموذج، الأدوات، والبرومبت.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => {
            const Icon = item.type === "video" ? Play : ImageIcon;
            const isVideo = item.type === "video";
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => setActive(item)}
                className="text-right glass-card rounded-2xl overflow-hidden group focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
              >
                <div className="relative h-44 overflow-hidden">
                  {isVideo ? (
                    <video
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover scale-[1.02] group-hover:scale-[1.06] transition-transform duration-500"
                    >
                      <source src={item.src} />
                    </video>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.src}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover scale-[1.02] group-hover:scale-[1.06] transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                  <div className="absolute top-3 right-3 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs bg-slate-950/40 border border-white/10 text-white/70">
                      <Icon size={14} />
                      {item.type === "video" ? "فيديو" : "صورة"}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">
                        {item.title}
                      </div>
                      {item.subtitle && (
                        <div className="text-xs text-white/55 mt-1 line-clamp-2">
                          {item.subtitle}
                        </div>
                      )}
                    </div>
                    <Sparkles className="text-cyan-300/70 shrink-0" size={18} />
                  </div>
                  <div className="mt-3 text-xs text-white/45">اضغط للتفاصيل</div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <Modal
          open={!!active}
          title={active?.title || ""}
          onClose={() => setActive(null)}
        >
          {active && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="glass-card rounded-2xl overflow-hidden border border-white/10">
                {active.type === "video" ? (
                  <video controls className="w-full h-56 object-cover bg-slate-950/30">
                    <source src={active.src} />
                  </video>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={active.src}
                    alt={active.title}
                    className="w-full h-56 object-cover bg-slate-950/30"
                  />
                )}
                <div className="p-4 text-sm text-white/70">
                  {active.notes || "—"}
                </div>
              </div>

              <div className="space-y-4">
                <div className="glass-card rounded-2xl p-4">
                  <div className="text-xs text-white/45">النموذج</div>
                  <div className="mt-1 text-sm text-white">{active.model || "—"}</div>
                </div>

                <div className="glass-card rounded-2xl p-4">
                  <div className="text-xs text-white/45">الأدوات</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(active.tools || ["—"]).map((t) => (
                      <span key={t}>{badge(t)}</span>
                    ))}
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs text-white/45">البرومبت</div>
                      <div className="text-xs text-white/45 mt-1">
                        (مختصر الآن، تقدر تبدله بالبرومبت الحقيقي)
                      </div>
                    </div>
                    <button
                      onClick={() => copy(active.prompt)}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl glass-card text-white/70 hover:text-cyan-300"
                    >
                      <Copy size={16} />
                      نسخ
                    </button>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap text-xs leading-relaxed text-white/70 bg-slate-950/30 border border-white/10 rounded-xl p-3">
                    {active.prompt || "—"}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}

