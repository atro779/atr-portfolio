export type MediaType = "video" | "image";

export type ProofItem = {
  id: string;
  type: MediaType;
  title: string;
  subtitle?: string;
  src: string; // Can be /public path or external URL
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
  headline: "مُنفّذ أتمتة وذكاء اصطناعي (بميزانية قليلة)",
  subheadline:
    "أبني نماذج أولية بسرعة: محتوى TikTok/IG، أتمتة n8n، بوتات WhatsApp/Telegram، وتركيب الأدوات مع النماذج.",
  // Hero background video (keep it small for Netlify).
  heroVideoSrc: "/hero-video.mp4",
  poeDefaultModel: "gemma-4-31b",
  // Use these as placeholders until you add your real links (Cloudinary/Supabase/etc).
  proof: [
    {
      id: "ad-video-1",
      type: "video",
      title: "فيديو إعلان منتج (نموجذ أولي)",
      subtitle: "قصير وخفيف للنشر",
      src: "/hero-video.mp4",
      model: "Kling / Seed / WEAVY.AI (حسب المتاح)",
      tools: ["تحويل صورة -> فيديو", "تحسين نص الإعلان", "قص سريع"],
      prompt:
        "اكتب وصف منتج مختصر + لقطة بصرية سينمائية + CTA. (سأضع البرومبت الحقيقي لاحقا)",
      notes:
        "أقدر أطلع نسخة احترافية أكثر حسب الميزانية (مثلا 100$) لأدوات أعلى جودة/سرعة.",
    },
    {
      id: "ad-video-2",
      type: "video",
      title: "فيديو إعلان ثاني (Placeholder)",
      subtitle: "سيتم استبداله برابطك",
      src: "/hero-video.mp4",
      model: "—",
      tools: ["—"],
      prompt: "—",
      notes: "استبدل src برابط الفيديو الحقيقي عندما تجهزه.",
    },
    {
      id: "news-img-1",
      type: "image",
      title: "قالب أخبار TikTok/IG (صورة)",
      subtitle: "موجز: وش صاير؟",
      src: "/proof/news-card-1.svg",
      tools: ["قالب تصميم", "نص موجز", "هوية بصرية ثابتة"],
      notes: "هذا مثال بصري للقالب، سيتم استبداله بصورك الحقيقية.",
    },
    {
      id: "news-img-2",
      type: "image",
      title: "قالب أخبار (نسخة ثانية)",
      subtitle: "Hook -> خبر -> لماذا مهم",
      src: "/proof/news-card-2.svg",
      tools: ["تناسق خطوط/ألوان", "قابل للتكرار يوميا"],
      notes: "Placeholder.",
    },
  ] satisfies ProofItem[],
  help: [
    {
      id: "news-accounts",
      title: "حسابات أخبار عصرية (TikTok/IG)",
      summary: "منشورات وفيديوهات موجزة بقالب ثابت وسريع.",
      details: [
        "اختيار مصادر ثابتة + أسلوب كتابة موحد",
        "تحويل الخبر إلى سكربت 20-35 ثانية",
        "قالب تصميم ثابت + نشر وجدولة",
      ],
    },
    {
      id: "content-repurpose",
      title: "تحويل محتوى لمنصات متعددة",
      summary: "فيديو واحد -> عدة نسخ (TikTok/IG/Telegram).",
      details: [
        "تلخيص + استخراج أفكار من فيديو طويل",
        "تجهيز عناوين + Hooks + CTA",
        "قص سريع + نصوص على الشاشة",
      ],
    },
    {
      id: "n8n-automation",
      title: "أتمتة بسيطة عبر n8n (مستوى متوسط)",
      summary: "Workflows تخفف العمل اليدوي وتزيد السرعة.",
      details: [
        "أحلل الهدف معك ثم أبني PoC سريع",
        "Google AI Studio يساعدني بإنشاء/تصحيح JSON ثم أنقله لـ n8n",
        "عند الأخطاء: Screenshot -> تحليل -> إصلاح",
      ],
    },
    {
      id: "tool-stacking",
      title: "تركيب الأدوات مع النماذج",
      summary: "توافق موديل + أداة + إخراج نهائي بشكل ثابت.",
      details: [
        "استخدام Router مثل OpenRouter لتبديل النماذج بسهولة",
        "تجارب Google Labs (مثل Stitch/Opal) لإخراج أجمل",
        "توثيق: أي موديل مناسب لأي مهمة",
      ],
    },
    {
      id: "bots",
      title: "بوتات WhatsApp / Telegram (PoC)",
      summary: "نسخ أولية للردود والأسئلة الشائعة وتحويل للبشر.",
      details: [
        "تدريب تعليمات لكل نشاط/محل",
        "تقسيم: أسئلة متكررة vs تحويل لموظف",
        "تحسين تدريجي حسب ردود العملاء",
      ],
    },
  ] satisfies HelpItem[],
};

