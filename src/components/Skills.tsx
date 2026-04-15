"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Crosshair,
  Brain,
  TrendingUp,
  Layers,
  Cloud,
  ShieldCheck,
} from "lucide-react";

const skillCategories = [
  {
    icon: Crosshair,
    titleKey: "skills.offensive.title",
    descKey: "skills.offensive.desc",
    tagsKey: "skills.offensive.tags",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: Brain,
    titleKey: "skills.ai.title",
    descKey: "skills.ai.desc",
    tagsKey: "skills.ai.tags",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: TrendingUp,
    titleKey: "skills.growth.title",
    descKey: "skills.growth.desc",
    tagsKey: "skills.growth.tags",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Layers,
    titleKey: "skills.fullstack.title",
    descKey: "skills.fullstack.desc",
    tagsKey: "skills.fullstack.tags",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Cloud,
    titleKey: "skills.digitalops.title",
    descKey: "skills.digitalops.desc",
    tagsKey: "skills.digitalops.tags",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: ShieldCheck,
    titleKey: "skills.cyberdefense.title",
    descKey: "skills.cyberdefense.desc",
    tagsKey: "skills.cyberdefense.tags",
    color: "from-teal-500 to-cyan-500",
  },
];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-20 px-4">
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
            {t("skills.title")}
          </h2>
          <p className="mt-3 text-white/50 text-sm md:text-base">
            {t("skills.subtitle")}
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {skillCategories.map((skill, i) => (
            <motion.div
              key={skill.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card rounded-xl p-5 group"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-lg bg-gradient-to-br ${skill.color} flex-shrink-0`}
                >
                  <skill.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {t(skill.titleKey)}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-3">
                    {t(skill.descKey)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {t(skill.tagsKey)
                      .split(", ")
                      .map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-full bg-white/5 text-cyan-400/80 border border-cyan-400/20"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
