"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ClipboardCopy, FileText, RotateCcw } from "lucide-react";

const topics = [
  "تطبيق أو موقع",
  "ذكاء اصطناعي أو وكيل",
  "أتمتة وربط خدمات",
  "مراجعة أمنية أو تقنية",
  "فكرة أخرى",
];

export default function ContactHub() {
  const [topic, setTopic] = useState(topics[0]);
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");

  const buildBrief = () =>
    [
      "طلب تعاون تقني — ATR",
      "نوع الطلب: " + topic,
      "التفاصيل: " + (details.trim() || "لم تُضف تفاصيل بعد."),
      "",
      "الهدف: تحديد المشكلة والنتيجة المطلوبة قبل اختيار الأدوات.",
    ].join("\n");

  const copyBrief = async () => {
    const brief = buildBrief();
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setStatus("تم نسخ الملخص. أرسله عبر وسيلة التواصل التي تختارها.");
    } catch {
      setCopied(false);
      setStatus("تعذر النسخ التلقائي في هذا المتصفح. يمكنك تحديد النص ونسخه يدوياً.");
      window.prompt("انسخ ملخص الطلب:", brief);
    }
  };

  const reset = () => {
    setTopic(topics[0]);
    setDetails("");
    setCopied(false);
    setStatus("");
  };

  return (
    <section id="contact" className="px-4 py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-[0.24em] text-cyan-300">05 / START A PROJECT</p>
          <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">لنبدأ من المشكلة، لا من قائمة الأدوات.</h2>
          <p className="max-w-lg text-sm leading-8 text-white/50">
            اكتب ما تريد بناءه أو فهمه. سيجهّز الموقع ملخصاً منظماً يمكنك نسخه وإرساله بالطريقة التي تفضّلها.
          </p>
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white/75">
              <FileText size={17} className="text-cyan-200" />
              ما الذي يجعل الطلب واضحاً؟
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-6 text-white/45">
              <li>• المشكلة الحالية أو المهمة المطلوبة.</li>
              <li>• النتيجة التي تريد الوصول إليها.</li>
              <li>• القيود المهمة: الوقت، الجهاز، الميزانية أو التقنية.</li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-5 md:p-7"
        >
          <label htmlFor="project-topic" className="mb-2 block text-xs text-white/50">نوع الطلب</label>
          <select
            id="project-topic"
            value={topic}
            onChange={(event) => { setTopic(event.target.value); setCopied(false); setStatus(""); }}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300/40"
          >
            {topics.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>

          <label htmlFor="project-details" className="mb-2 mt-5 block text-xs text-white/50">اشرح الفكرة أو المشكلة</label>
          <textarea
            id="project-details"
            value={details}
            onChange={(event) => { setDetails(event.target.value); setCopied(false); setStatus(""); }}
            maxLength={1800}
            rows={6}
            placeholder="ما الذي تريد إنجازه؟ ما الذي جرّبته؟ وما النتيجة المتوقعة؟"
            className="w-full resize-y rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm leading-7 text-white outline-none placeholder:text-white/25 focus:border-cyan-300/40"
          />
          <div className="mt-2 flex items-center justify-between text-[11px] text-white/30">
            <span>لا تكتب كلمات مرور أو مفاتيح API أو بيانات حساسة.</span>
            <span>{details.length}/1800</span>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={copyBrief} className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
              {copied ? <Check size={16} /> : <ClipboardCopy size={16} />}
              {copied ? "تم النسخ" : "نسخ ملخص الطلب"}
            </button>
            <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/55 transition hover:border-white/25 hover:text-white">
              <RotateCcw size={15} /> إعادة ضبط
            </button>
          </div>
          {status && <p role="status" className="mt-4 text-xs leading-6 text-cyan-100/80">{status}</p>}
        </motion.div>
      </div>
    </section>
  );
}
