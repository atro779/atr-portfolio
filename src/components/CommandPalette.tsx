"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Search, X } from "lucide-react";

const commands = [
  { label: "الرئيسية", description: "العودة إلى بداية الصفحة", id: "hero", keywords: "home start" },
  { label: "من أنا", description: "التعريف وطريقة التفكير", id: "about", keywords: "about profile" },
  { label: "المشاريع", description: "استكشاف المشاريع والتجارب", id: "work", keywords: "projects work" },
  { label: "المهارات", description: "المجالات والأدوات", id: "skills", keywords: "skills tools" },
  { label: "مختبر الأنظمة", description: "استكشاف طبقات النظام", id: "lab", keywords: "system architecture lab" },
  { label: "التواصل", description: "صياغة طلب تقني", id: "contact", keywords: "contact brief" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;
    return commands.filter((item) =>
      [item.label, item.description, item.keywords].join(" ").toLowerCase().includes(normalized)
    );
  }, [query]);

  const navigate = (id: string) => {
    setOpen(false);
    setQuery("");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-xs text-white/55 transition hover:border-cyan-300/25 hover:text-white md:px-3"
        aria-label="فتح لوحة الأوامر"
        title="لوحة الأوامر — Ctrl+K"
      >
        <Command size={15} />
        <span className="hidden md:inline">استكشف بسرعة</span>
        <kbd className="hidden rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-white/35 md:inline">Ctrl K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[120] flex items-start justify-center bg-slate-950/75 px-4 pt-[15vh] backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-[#0b1020] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                <Search size={18} className="shrink-0 text-cyan-200" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="ابحث عن قسم أو اكتب كلمة..."
                  className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/30"
                />
                <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-2 text-white/45 hover:bg-white/5 hover:text-white" aria-label="إغلاق">
                  <X size={17} />
                </button>
              </div>
              <div className="max-h-[55vh] overflow-y-auto p-2">
                {filtered.length ? filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-right transition hover:bg-white/[0.06]"
                  >
                    <span>
                      <span className="block text-sm font-medium text-white">{item.label}</span>
                      <span className="mt-1 block text-xs text-white/40">{item.description}</span>
                    </span>
                    <ArrowUpRight size={16} className="text-white/25" />
                  </button>
                )) : (
                  <div className="px-4 py-10 text-center text-sm text-white/40">لا توجد نتيجة مطابقة.</div>
                )}
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[11px] text-white/30">
                <span>لوحة تنقّل ATR</span>
                <span>Esc للإغلاق</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
