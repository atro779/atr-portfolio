"use client";

import { motion } from "framer-motion";
import { Lock, Database, Sparkle } from "lucide-react";

export default function DigitalTwin() {
  return (
    <section id="twin" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white">توءم رقمي (نسخة مصغّرة)</h2>
          <p className="mt-3 text-white/55 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
            فكرة بوت يشرح شخصيتي ومهاراتي داخل الموقع. النسخة المصغّرة تعتمد على تعليمات مكتوبة
            وبعض البيانات التي أصدّرها رسميا من المنصات (حسب المتاح).
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 text-white font-semibold">
              <Database className="text-cyan-300/80" size={18} />
              بيانات (اختياري)
            </div>
            <div className="mt-3 text-sm text-white/60 leading-relaxed">
              لو تم تصدير بيانات (مثل لايكات/تعليقات/سجل) بشكل رسمي من المنصات، أقدر أستعملها
              كمادة مرجعية لتخصيص الردود.
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 text-white font-semibold">
              <Sparkle className="text-cyan-300/80" size={18} />
              تعليمات شخصية
            </div>
            <div className="mt-3 text-sm text-white/60 leading-relaxed">
              أهم جزء: System Prompt مضبوط يشرح واقعيتي، قدراتي، حدودي، وكيف أقدر أساعد طارق.
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 text-white font-semibold">
              <Lock className="text-amber-300/90" size={18} />
              خصوصية وحدود
            </div>
            <div className="mt-3 text-sm text-white/60 leading-relaxed">
              أي دمج بيانات يكون بإذن واضح وبشكل قانوني فقط. حاليا نعرض “نسخة مصغّرة” بدون
              وعود كبيرة.
            </div>
            <div className="mt-4 text-xs text-white/45">
              ترقية لاحقة ممكنة (تقريبا 200$) لو احتجنا تحليل أعمق وبنية أقوى.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

