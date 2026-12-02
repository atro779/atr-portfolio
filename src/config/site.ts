export type MediaType = "video" | "image";

export type ProofItem = {
  id: string;
  type: MediaType;
  title: string;
  subtitle?: string;
  src: string;
  model?: string;
  tools?: string[];
  prompt?: string;
  notes?: string;
};

export type HelpItem = {
  id: string;
  title: string;
  summary: string;
  details: string[];
};

export const SITE = {
  name: "ATR",
  headline: "أفكّك التقنية، وأحوّل الأفكار إلى أنظمة قابلة للتجربة.",
  subheadline:
    "ذكاء اصطناعي، برمجة، وأمن سيبراني — مساحة أشارك فيها المشاريع والتجارب التقنية بوضوح، من النموذج الأولي إلى التحسين.",
  heroVideoSrc: "/hero-video.mp4",
  poeDefaultModel: "gemma-4-31b",
  // Intentionally empty until real, verified work samples are added.
  proof: [] satisfies ProofItem[],
  // No social-channel management or platform-promotion services are listed here.
  help: [
    {
      id: "ai-systems",
      title: "أنظمة وتطبيقات الذكاء الاصطناعي",
      summary: "تجربة النماذج والوكلاء وربطها بتطبيقات قابلة للاستخدام.",
      details: [
        "اختيار النموذج وفق المهمة والتكلفة.",
        "ربط واجهات API مع التطبيق والخدمات.",
        "فصل الذاكرة عن منطق التنفيذ ومراجعة جودة النتائج.",
      ],
    },
    {
      id: "software-products",
      title: "تطوير المنتجات الرقمية",
      summary: "بناء واجهات ونماذج أولية وربطها بالخدمات وقواعد البيانات.",
      details: [
        "تقسيم المشروع إلى وحدات واضحة.",
        "اختبار تدفقات الاستخدام وحالات الفشل.",
        "تحسين الأداء وسهولة الصيانة تدريجياً.",
      ],
    },
    {
      id: "security-review",
      title: "المراجعة الأمنية والخصوصية",
      summary: "فهم الصلاحيات وتدفق البيانات وتقليل المخاطر التقنية.",
      details: [
        "مراجعة نقاط الإدخال والصلاحيات.",
        "تحديد أماكن حفظ الأسرار والبيانات الحساسة.",
        "تطبيق مبدأ أقل صلاحية وتوثيق النتائج.",
      ],
    },
  ] satisfies HelpItem[],
} as const;
