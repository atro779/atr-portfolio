"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";

export type Language = "ar" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Navbar
    "nav.home": "الرئيسية",
    "nav.skills": "المهارات",
    "nav.services": "الخدمات",
    "nav.contact": "التواصل",

    // Hero
    "hero.title": "مهندس رقمي واستراتيجي أمن سيبراني",
    "hero.bio": "أقوم بهندسة الأتمتة المدعومة بالذكاء الاصطناعي وتعزيز البنية التحتية ضد التهديدات المتقدمة. متخصص في بناء حلول رقمية شاملة تجمع بين الأمن، الأداء، والابتكار.",
    "hero.cta": "ابدأ الاستكشاف",

    // Stats
    "stats.projects": "مشروع منجز",
    "stats.years": "سنوات الخبرة",
    "stats.clients": "عميل راضٍ",
    "stats.certifications": "شهادة احترافية",

    // Skills
    "skills.title": "شبكة المهارات متعددة التخصصات",
    "skills.subtitle": "خبرات متكاملة لبناء حلول رقمية شاملة",

    "skills.offensive.title": "الأمن الهجومي",
    "skills.offensive.desc": "اختبار اختراق متقدم وهندسة استغلال الثغرات لأنظمة مؤسسية",
    "skills.offensive.tags": "Burp Suite, Metasploit, Nmap",

    "skills.ai.title": "الذكاء الاصطناعي والأتمتة",
    "skills.ai.desc": "بناء نماذج تعلم آلي ووكلاء ذكاء اصطناعي لأتمتة العمليات المعقدة",
    "skills.ai.tags": "TensorFlow, LangChain, Python",

    "skills.growth.title": "تسويق النمو",
    "skills.growth.desc": "استراتيجيات نمو قائمة على البيانات مع تحسين معدلات التحويل",
    "skills.growth.tags": "SEO, CRO, Google Analytics",

    "skills.fullstack.title": "تطوير فول ستاك",
    "skills.fullstack.desc": "هندسة خدمات مصغرة قابلة للتوسع مع معماريات آمنة",
    "skills.fullstack.tags": "Node.js, React, PostgreSQL",

    "skills.digitalops.title": "العمليات الرقمية",
    "skills.digitalops.desc": "أتمتة خطوط CI/CD مع مراقبة البنية التحتية السحابية",
    "skills.digitalops.tags": "Docker, Kubernetes, Terraform",

    "skills.cyberdefense.title": "الدفاع السيبراني",
    "skills.cyberdefense.desc": "تقوية البنية التحتية وإدارة الثغرات والاستجابة للحوادث",
    "skills.cyberdefense.tags": "SIEM, IDS/IPS, Firewalls",

    // Services
    "services.title": "خدمات احترافية متكاملة",
    "services.subtitle": "حلول مخصصة للأعمال الرقمية الحديثة",

    "services.automation.title": "أتمتة العمليات",
    "services.automation.desc": "تصميم خطوط أتمتة ذكية تقلل التدخل البشري بنسبة 80%",

    "services.security.title": "الأمن السيبراني",
    "services.security.desc": "تدقيق أمني شامل واختبار اختراق مع تقارير تنفيذية مفصلة",

    "services.growth.title": "استراتيجية النمو",
    "services.growth.desc": "خطط نمو شاملة مع تحليلات أداء وتحسين مستمر",

    // Contact
    "contact.title": "لنبدأ مشروعك القادم",
  },
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.skills": "Skills",
    "nav.services": "Services",
    "nav.contact": "Contact",

    // Hero
    "hero.title": "Digital Architect & Cybersecurity Strategist",
    "hero.bio": "Engineering AI-driven automation & hardening infrastructure against advanced threats. Specialized in building comprehensive digital solutions that blend security, performance, and innovation.",
    "hero.cta": "Start Exploration",

    // Stats
    "stats.projects": "Projects Delivered",
    "stats.years": "Years Experience",
    "stats.clients": "Satisfied Clients",
    "stats.certifications": "Professional Certs",

    // Skills
    "skills.title": "Multidisciplinary Skill Grid",
    "skills.subtitle": "Integrated expertise for comprehensive digital solutions",

    "skills.offensive.title": "Offensive Security",
    "skills.offensive.desc": "Advanced penetration testing & exploit engineering for enterprise systems",
    "skills.offensive.tags": "Burp Suite, Metasploit, Nmap",

    "skills.ai.title": "AI & Automation",
    "skills.ai.desc": "Building ML models & AI agents to automate complex business workflows",
    "skills.ai.tags": "TensorFlow, LangChain, Python",

    "skills.growth.title": "Growth Marketing",
    "skills.growth.desc": "Data-driven growth strategies with conversion rate optimization",
    "skills.growth.tags": "SEO, CRO, Google Analytics",

    "skills.fullstack.title": "Full-Stack Development",
    "skills.fullstack.desc": "Architecting scalable Node.js microservices with secure architectures",
    "skills.fullstack.tags": "Node.js, React, PostgreSQL",

    "skills.digitalops.title": "Digital Operations",
    "skills.digitalops.desc": "Automating CI/CD pipelines & cloud infrastructure monitoring",
    "skills.digitalops.tags": "Docker, Kubernetes, Terraform",

    "skills.cyberdefense.title": "Cyber Defense",
    "skills.cyberdefense.desc": "Infrastructure hardening, vulnerability management & incident response",
    "skills.cyberdefense.tags": "SIEM, IDS/IPS, Firewalls",

    // Services
    "services.title": "Professional Services Suite",
    "services.subtitle": "Custom solutions for modern digital enterprises",

    "services.automation.title": "Process Automation",
    "services.automation.desc": "Designing intelligent automation pipelines reducing human intervention by 80%",

    "services.security.title": "Cybersecurity Auditing",
    "services.security.desc": "Comprehensive security audits & penetration testing with executive reporting",

    "services.growth.title": "Growth Strategy",
    "services.growth.desc": "End-to-end growth plans with performance analytics & iterative optimization",

    // Contact
    "contact.title": "Let's Build Your Next Project",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ar");

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.body.style.fontFamily =
      lang === "ar"
        ? "var(--font-cairo), system-ui, sans-serif"
        : "var(--font-inter), system-ui, sans-serif";
  }, [lang]);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
  }, []);

  const t = useCallback(
    (key: string) => {
      return translations[lang][key] || key;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
