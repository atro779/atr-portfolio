"use client";

import { motion } from "framer-motion";
import { MessageCircle, Video, Send, Instagram } from "lucide-react";

const contactLinks = [
  {
    icon: MessageCircle,
    href: "https://wa.me/",
    label: "WhatsApp (ضع رابطك)",
    color: "text-green-400",
  },
  {
    icon: Video,
    href: "https://www.tiktok.com/",
    label: "TikTok (ضع رابطك)",
    color: "text-pink-400",
  },
  {
    icon: Send,
    href: "https://t.me/",
    label: "Telegram (ضع رابطك)",
    color: "text-cyan-400",
  },
  {
    icon: Instagram,
    href: "https://instagram.com/",
    label: "Instagram (ضع رابطك)",
    color: "text-purple-400",
  },
];

export default function ContactHub() {
  return (
    <section id="contact" className="py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-4xl font-bold text-white mb-6"
        >
          التواصل
        </motion.h2>
        {/* Floating icon bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl px-6 py-4 inline-flex items-center gap-4 md:gap-6 flex-wrap justify-center"
        >
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`p-3 rounded-full glass-card glow-icon ${link.color}`}
              aria-label={link.label}
              title={link.label}
            >
              <link.icon className="w-6 h-6" />
            </motion.a>
          ))}
        </motion.div>
        <div className="mt-5 text-xs text-white/45">
          ملاحظة: الروابط هنا placeholders. بدّلها بروابطك قبل الإرسال.
        </div>
      </div>
    </section>
  );
}
