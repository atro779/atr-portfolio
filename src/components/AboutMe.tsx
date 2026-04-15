"use client";

import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, Zap, Cpu, Wrench } from "lucide-react";

const strengths = [
  { icon: Zap, title: "سريع التعلّم", desc: "أقدر أتعلم أداة جديدة وأطبقها بسرعة." },
  { icon: Cpu, title: "فهم أدوات AI", desc: "أعرف كيف أركّب موديل + أداة + إخراج." },
  { icon: Wrench, title: "خبرة تقنية عملية", desc: "اشتغلت سابقا في صيانة الهواتف (سوفت/هارد)." },
];

const limits = [
  "أعتمد على الأدوات المجانية غالبا بسبب الميزانية.",
  "جهازي بسيط، فأنفّذ أشياء خفيفة/سحابية قدر الإمكان.",
  "مستواي متوسط حاليا، لكن أتحسن بسرعة بالعمل والممارسة.",
];

export default function AboutMe() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white">من أنا</h2>
          <p className="mt-3 text-white/55 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
            أنا ATR. أشتغل على تنفيذ أفكار الذكاء الاصطناعي والأتمتة بشكل عملي. هدفي أطلع
            نتيجة تشتغل، ثم نطوّرها تدريجيا حسب الميزانية والمتطلبات.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 text-white mb-4">
              <CheckCircle2 className="text-cyan-300" size={20} />
              <h3 className="text-lg font-semibold">نقاط قوة</h3>
            </div>
            <div className="space-y-4">
              {strengths.map((s) => (
                <div key={s.title} className="flex items-start gap-3">
                  <s.icon className="text-cyan-300/80 mt-0.5" size={18} />
                  <div>
                    <div className="text-sm font-semibold text-white">{s.title}</div>
                    <div className="text-sm text-white/60 mt-1">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 text-white mb-4">
              <AlertTriangle className="text-amber-300" size={20} />
              <h3 className="text-lg font-semibold">حدود واقعية</h3>
            </div>
            <ul className="space-y-2 text-sm text-white/65 leading-relaxed">
              {limits.map((l) => (
                <li key={l} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/30" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 text-xs text-white/45">
              ملاحظة: أقدر أسوي فيديوهات احترافية أكثر إذا توفرت ميزانية لأدوات أعلى جودة
              (مثلا 100$ حسب المشروع).
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

