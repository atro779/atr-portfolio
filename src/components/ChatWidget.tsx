"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, X, Sparkles } from "lucide-react";
import { useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const quickChips = [
  { id: "work", label: "المشاريع" },
  { id: "skills", label: "المهارات" },
  { id: "lab", label: "بنية الأنظمة" },
  { id: "contact", label: "طلب تقني" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "assistant",
      content: "مرحباً. اسألني عن مشاريع ATR أو المهارات أو طريقة التفكير في بناء الأنظمة.",
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    if (text.length > 1200) return;

    setInput("");
    setLoading(true);
    setMsgs((current) => [...current, { role: "user", content: text }]);

    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setMsgs((current) => [
          ...current,
          { role: "assistant", content: data?.error || "المساعد غير متاح حالياً. يمكنك استكشاف أقسام الموقع بدلاً من ذلك." },
        ]);
        return;
      }

      const reply = String(data?.message || "").trim();
      setMsgs((current) => [
        ...current,
        { role: "assistant", content: reply || "لم يصل رد قابل للعرض. جرّب صياغة السؤال بطريقة أخرى." },
      ]);
    } catch {
      setMsgs((current) => [
        ...current,
        { role: "assistant", content: "تعذر الاتصال بالمساعد الآن. تحقق من اتصالك أو جرّب لاحقاً." },
      ]);
    } finally {
      setLoading(false);
      requestAnimationFrame(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
      });
    }
  };

  return (
    <>
      {!open && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2 rounded-2xl border border-cyan-200/20 bg-[#101b2b]/95 px-4 py-3 text-sm text-white shadow-2xl shadow-cyan-950/30 backdrop-blur-xl transition hover:border-cyan-200/40 hover:text-cyan-100"
          aria-label="فتح مساعد ATR"
        >
          <MessageCircle size={18} className="text-cyan-200" />
          اسأل ATR
        </motion.button>
      )}

      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-4 right-4 z-[95] flex max-h-[min(620px,calc(100dvh-2rem))] w-[min(92vw,390px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b1020]/95 shadow-2xl shadow-black/50 backdrop-blur-2xl"
            aria-label="مساعد ATR"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200"><Sparkles size={17} /></span>
                <div>
                  <div className="text-sm font-semibold text-white">مساعد ATR</div>
                  <div className="mt-1 text-[11px] text-white/40">استفسارات عن المشاريع والبنية التقنية</div>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 text-white/45 hover:bg-white/5 hover:text-white" aria-label="إغلاق الدردشة">
                <X size={17} />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-white/10 px-4 py-3">
              {quickChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => { setOpen(false); scrollTo(chip.id); }}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-white/50 transition hover:border-cyan-200/25 hover:text-cyan-100"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {msgs.map((message, index) => (
                <div
                  key={index}
                  className={message.role === "user"
                    ? "ml-auto max-w-[90%] rounded-2xl rounded-br-md border border-cyan-200/15 bg-cyan-300/[0.09] px-3 py-2.5 text-sm leading-6 text-white/85"
                    : "mr-auto max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.045] px-3 py-2.5 text-sm leading-6 text-white/70"}
                >
                  {message.content}
                </div>
              ))}
              {loading && <div className="mr-auto rounded-2xl bg-white/[0.045] px-3 py-2 text-xs text-white/45">يجهّز الرد...</div>}
            </div>

            <div className="border-t border-white/10 p-3">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void send(); } }}
                  maxLength={1200}
                  placeholder="اكتب سؤالك..."
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950/65 px-3 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-200/35"
                />
                <button type="button" onClick={() => void send()} disabled={loading || !input.trim()} className="rounded-xl bg-cyan-300 p-3 text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-40" aria-label="إرسال السؤال">
                  <Send size={16} />
                </button>
              </div>
              <p className="mt-2 px-1 text-[10px] leading-5 text-white/30">لا ترسل كلمات مرور أو مفاتيح API أو معلومات شخصية حساسة.</p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
