"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, X, Sparkles } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { SITE } from "@/config/site";

type Msg = { role: "user" | "assistant"; content: string };

const quickChips = [
  { id: "proof", label: "الأعمال" },
  { id: "help", label: "كيف أساعدك" },
  { id: "workflow", label: "طريقة العمل" },
  { id: "limits", label: "القيود/الميزانية" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>(() => [
    {
      role: "assistant",
      content:
        "مرحبا. اسألني عن مهارات ATR أو افتح قسم من الموقع من الأزرار السريعة.",
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  const system = useMemo(() => {
    return [
      `أنت مساعد دردشة داخل موقع تعريفي لشخص اسمه ${SITE.name}.`,
      "الهدف: شرح مهاراته وخبراته بشكل واقعي بدون مبالغة، وتوجيه الزائر لأقسام الموقع.",
      "إذا سُئلت عن تنفيذ غير قانوني/تحايل: ارفض بلطف وابقَ في إطار قانوني وأخلاقي.",
      "أسلوب الرد: عربي مختصر، نقاط قصيرة، واقتراح خطوة تالية واحدة.",
    ].join("\n");
  }, []);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setLoading(true);

    const next: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs(next);

    // Auto-scroll
    setTimeout(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    }, 50);

    try {
      const res = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          message: text,
          model: SITE.poeDefaultModel,
          system,
        }),
      });

      if (!res.ok) {
        const fallback =
          "الدردشة الذكية غير مفعلة حاليا (أو ما في مفتاح على Netlify). تقدر تتصفح الأقسام من الأعلى: من أنا، الأعمال، وكيف أساعدك.";
        setMsgs((m) => [...m, { role: "assistant", content: fallback }]);
        return;
      }

      const data = await res.json();
      const content = String(data?.message || "").trim() || "—";
      setMsgs((m) => [...m, { role: "assistant", content }]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "تعذر الاتصال بالدردشة الآن. افتح قسم (الأعمال) أو (كيف أساعدك) وشوف التفاصيل.",
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
      }, 50);
    }
  };

  return (
    <>
      {/* Toggle button */}
      <div className="fixed bottom-5 right-5 z-[90]">
        {!open && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setOpen(true)}
            className="glass-card rounded-2xl px-4 py-3 flex items-center gap-2 text-white/80 hover:text-cyan-300"
          >
            <MessageCircle size={18} />
            دردشة
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-5 right-5 z-[95] w-[92vw] max-w-sm glass rounded-2xl overflow-hidden border border-white/10"
          >
            <div className="px-4 py-3 flex items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-cyan-300/80" />
                <div>
                  <div className="text-sm font-semibold text-white">اسألني عن ATR</div>
                  <div className="text-xs text-white/50">
                    نموذج Poe: {SITE.poeDefaultModel}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-2 rounded-full glass-card text-white/70 hover:text-cyan-300"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>

            <div className="px-4 py-3 border-b border-white/10 flex flex-wrap gap-2">
              {quickChips.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setOpen(false);
                    scrollTo(c.id);
                  }}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-cyan-200"
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div
              ref={listRef}
              className="h-64 overflow-auto px-4 py-3 space-y-3"
            >
              {msgs.map((m, idx) => (
                <div
                  key={idx}
                  className={`max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed border ${
                    m.role === "user"
                      ? "ml-auto bg-cyan-500/10 border-cyan-300/20 text-white/85"
                      : "mr-auto bg-white/5 border-white/10 text-white/75"
                  }`}
                >
                  {m.content}
                </div>
              ))}
              {loading && (
                <div className="mr-auto max-w-[70%] rounded-2xl px-3 py-2 text-sm bg-white/5 border border-white/10 text-white/60">
                  يكتب...
                </div>
              )}
            </div>

            <div className="px-4 py-3 border-t border-white/10 flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") send();
                }}
                placeholder="اكتب سؤالك..."
                className="flex-1 bg-slate-950/30 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/85 placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
              />
              <button
                onClick={send}
                disabled={loading}
                className="px-3 py-2 rounded-xl glass-card text-white/80 hover:text-cyan-300 disabled:opacity-50"
                aria-label="Send"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

