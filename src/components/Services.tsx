"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Bot, Shield, Rocket } from "lucide-react";

const services = [
  {
    icon: Bot,
    titleKey: "services.automation.title",
    descKey: "services.automation.desc",
    image: "/projects/automation.svg",
  },
  {
    icon: Shield,
    titleKey: "services.security.title",
    descKey: "services.security.desc",
    image: "/projects/cybersecurity.svg",
  },
  {
    icon: Rocket,
    titleKey: "services.growth.title",
    descKey: "services.growth.desc",
    image: "/projects/growth.svg",
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white">
            {t("services.title")}
          </h2>
          <p className="mt-3 text-white/50 text-sm md:text-base">
            {t("services.subtitle")}
          </p>
        </motion.div>

        {/* Services Grid - 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              {/* Image with transparency overlay */}
              <div className="relative h-48 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                {/* 50% transparency overlay so video is visible through card */}
                <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[1px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <service.icon className="w-12 h-12 text-cyan-400/80 drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {t(service.titleKey)}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {t(service.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
