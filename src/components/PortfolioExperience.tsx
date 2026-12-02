"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight, BrainCircuit, Code2, Cpu, Database, Layers3, LockKeyhole,
  Network, ShieldCheck, Smartphone, Sparkles, Workflow, Terminal, Bot, GitBranch
} from "lucide-react";
import Modal from "@/components/Modal";

type Category = "all" | "ai" | "software" | "security" | "automation";
type Project = {
  id: string;
  category: Exclude<Category, "all">;
  title: string;
  description: string;
  state: string;
  ownership: string;
  stack: string[];
  problem: string;
  approach: string;
  next: string;
  url?: string;
  icon: LucideIcon;
};

const filters: { id: Category; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "ai", label: "ذكاء اصطناعي" },
  { id: "software", label: "تطوير" },
  { id: "security", label: "أمن سيبراني" },
  { id: "automation", label: "أتمتة" },
];

const projects: Project[] = [
  {
    id: "lamsa",
    category: "ai",
    title: "Lamsa — مساعد ذكي للهواتف",
    description: "مشروع لتجربة مساعد Android يجمع المحادثة والذاكرة وتكامل الخدمات في واجهة واحدة.",
    state: "قيد التطوير",
    ownership: "مشروع شخصي",
    stack: ["Android", "AI APIs", "Supabase", "GitHub Actions"],
    problem: "كيف يتحول المساعد من نافذة محادثة إلى أداة يمكنها الاحتفاظ بالسياق وتنفيذ مهام مفيدة؟",
    approach: "تقسيم النظام إلى واجهة، طبقة تنسيق، خدمات خارجية، وتخزين مع مراعاة الصلاحيات وحماية البيانات.",
    next: "تحسين استقرار البناء، اختبار تدفقات الدخول والتخزين، ثم توثيق حدود الصلاحيات.",
    url: "https://github.com/atro779/Lamsa",
    icon: Smartphone,
  },
  {
    id: "openphoneuse",
    category: "security",
    title: "OpenPhoneUse — مراجعة مفتوحة المصدر",
    description: "دراسة هندسية لتطبيق وكيل Android: الصلاحيات، تدفق البيانات، وحدود التحكم بالجهاز.",
    state: "دراسة تقنية",
    ownership: "مشروع خارجي مفتوح المصدر — ليس من تأليفي",
    stack: ["Android", "Privacy", "Permissions", "Code Review"],
    problem: "فهم ما الذي يستطيع الوكيل الوصول إليه فعلياً، وما البيانات التي تغادر الجهاز.",
    approach: "تتبّع نقاط الإدخال والإخراج، مراجعة الصلاحيات، وفصل القدرات الضرورية عن الامتيازات الزائدة.",
    next: "تحويل الملاحظات إلى قائمة تحقق أمنية واختبارات قابلة للتكرار.",
    url: "https://github.com/joungminsung/OpenPhoneUse",
    icon: ShieldCheck,
  },
  {
    id: "portfolio",
    category: "software",
    title: "ATR — مساحة العمل الرقمية",
    description: "إعادة بناء هذا الموقع كواجهة تفاعلية لعرض المشاريع وطريقة التفكير والتجارب التقنية.",
    state: "إصدار قيد التحسين",
    ownership: "مشروع شخصي",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    problem: "المواقع الشخصية التقليدية تعرض روابط ثابتة ولا تشرح كيف تعمل الأنظمة أو ما الذي يجري تطويره.",
    approach: "واجهة مكوّنة من وحدات تفاعلية، حالات مشاريع واضحة، واستكشاف مباشر للمهارات والبنية.",
    next: "إضافة حالات استخدام موثقة وربط نماذج الأعمال ببيانات حقيقية عند توفرها.",
    url: "https://github.com/atro779/atr-portfolio",
    icon: Layers3,
  },
  {
    id: "orchestration",
    category: "automation",
    title: "مختبر تكامل النماذج والوكلاء",
    description: "تجارب على ربط نماذج مختلفة بواجهات API وأدوات خارجية ضمن تدفقات عمل قابلة للفهم.",
    state: "مختبر تجارب",
    ownership: "تجارب شخصية",
    stack: ["LLMs", "API Integration", "Telegram Bots", "Automation"],
    problem: "تعدد النماذج والخدمات يسبب تشتت السياق وصعوبة التحكم في التكلفة والموثوقية.",
    approach: "فصل اختيار النموذج عن منطق التطبيق، وتحديد مدخلات ومخرجات واضحة لكل أداة.",
    next: "بناء تقييمات صغيرة لقياس الدقة، زمن الاستجابة، واستهلاك الموارد قبل اعتماد أي نموذج.",
    icon: Workflow,
  },
];

type SkillGroup = {
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
};

const skillGroups: SkillGroup[] = [
  {
    title: "الذكاء الاصطناعي",
    description: "تجربة النماذج اللغوية وربطها بالتطبيقات والوكلاء، مع الاهتمام بالسياق والذاكرة وجودة المخرجات.",
    tags: ["LLMs", "Prompt Design", "API Integration", "AI Agents", "RAG — قيد الاستكشاف"],
    icon: BrainCircuit,
  },
  {
    title: "البرمجة وبناء المنتجات",
    description: "بناء واجهات وتطبيقات ونماذج أولية، وربط الواجهة بالخدمات وقواعد البيانات.",
    tags: ["Python", "JavaScript", "TypeScript", "HTML / CSS", "Node.js", "Next.js"],
    icon: Code2,
  },
  {
    title: "الأمن السيبراني",
    description: "اهتمام تطبيقي بأمن الويب والهواتف، تحليل الصلاحيات، OSINT، وفهم مسارات البيانات.",
    tags: ["Web Security", "OSINT", "Android Review", "Reverse Engineering — تعلّم"],
    icon: ShieldCheck,
  },
  {
    title: "الأتمتة والبنية",
    description: "تركيب الخدمات وإدارة تدفقات العمل والنشر، مع التركيز على البساطة وقابلية الصيانة.",
    tags: ["Supabase", "Netlify", "GitHub", "Telegram Bots", "Termux", "n8n"],
    icon: Network,
  },
];

const architecture = [
  {
    id: "interface",
    label: "واجهة المستخدم",
    subtitle: "UI / UX",
    detail: "تستقبل طلب المستخدم وتعرض النتيجة. يجب أن تكون واضحة، سريعة، وتكشف حالة التنفيذ والأخطاء دون تسريب تفاصيل داخلية.",
    icon: Smartphone,
  },
  {
    id: "orchestration",
    label: "طبقة التنسيق",
    subtitle: "Orchestration",
    detail: "تتحقق من المدخلات، تختار الأداة المناسبة، وتدير تدفق العمل. لا ينبغي أن تمنح كل أداة صلاحيات غير لازمة.",
    icon: Workflow,
  },
  {
    id: "models",
    label: "النماذج والأدوات",
    subtitle: "Models / Tools",
    detail: "تُعامل النماذج كمكونات قابلة للاستبدال. تُقاس الجودة والسرعة والتكلفة، ولا يُفترض أن النموذج يملك صلاحية تنفيذ كل شيء.",
    icon: Cpu,
  },
  {
    id: "data",
    label: "البيانات والحماية",
    subtitle: "Data / Security",
    detail: "تُحفظ البيانات الضرورية فقط، وتُحمى المفاتيح على الخادم، وتُراجع الصلاحيات ومسارات النقل والتخزين.",
    icon: LockKeyhole,
  },
];

export default function PortfolioExperience() {
  const [category, setCategory] = useState<Category>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeLayer, setActiveLayer] = useState("orchestration");
  const visibleProjects = useMemo(
    () => category === "all" ? projects : projects.filter((project) => project.category === category),
    [category]
  );
  const selectedLayer = architecture.find((item) => item.id === activeLayer) ?? architecture[1];

  return (
    <>
      <section id="about" className="px-4 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <p className="text-xs font-semibold tracking-[0.24em] text-cyan-300">01 / PROFILE</p>
            <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">أفضّل فهم النظام قبل إضافة المزيد من الأدوات.</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="glass rounded-3xl p-6 md:p-8"
          >
            <p className="text-base leading-8 text-white/75">
              أنا ATR. أعمل على تقاطع الذكاء الاصطناعي والبرمجة والأمن السيبراني. أهتم بتفكيك الأدوات وفهم طريقة عملها، ثم ربطها في تطبيقات وتجارب يمكن اختبارها وتحسينها.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/50">
              هذه المساحة توثّق مشاريع فعلية وتجارب قيد التطوير بوضوح؛ لا أخلط بين نموذج أولي ومنتج مكتمل، ولا أضع أرقاماً أو شهادات غير موثقة.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <BrainCircuit className="mb-3 text-cyan-300" size={20} />
                <div className="text-sm font-semibold text-white">تفكير منظومي</div>
                <div className="mt-1 text-xs leading-5 text-white/45">فهم العلاقة بين المكونات</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <LockKeyhole className="mb-3 text-fuchsia-300" size={20} />
                <div className="text-sm font-semibold text-white">الأمن والخصوصية</div>
                <div className="mt-1 text-xs leading-5 text-white/45">تقليل الصلاحيات وحماية البيانات</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="work" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-cyan-300">02 / SELECTED WORK</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">مشاريع وتجارب</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">استكشف المشروع حسب مجاله. افتح أي بطاقة لمعرفة الهدف، المقاربة، والحالة الحالية.</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/55">
              <GitBranch size={14} className="text-cyan-300" />
              حالات المشاريع معلنة بوضوح
            </span>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setCategory(filter.id)}
                aria-pressed={category === filter.id}
                className={category === filter.id
                  ? "rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100"
                  : "rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/55 transition hover:border-white/25 hover:text-white"}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {visibleProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => setActiveProject(project)}
                  className="glass-card group rounded-3xl p-6 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.07] text-cyan-200">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-white/55">{project.state}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 min-h-[3.5rem] text-sm leading-7 text-white/55">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-white/45">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-sm text-cyan-200/80">
                    <span>اكتشف التفاصيل</span>
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-cyan-300">03 / TOOLBOX</p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">مجالات وأدوات</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">مجالات أعمل عليها وأطوّر فيها مهاراتي. لا توجد نسب تقدم شكلية؛ التفاصيل أهم من أشرطة التقييم.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="glass-card rounded-3xl p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.05] text-cyan-200"><Icon size={21} /></div>
                    <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/55">{group.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.tags.map((tag) => <span key={tag} className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-white/60">{tag}</span>)}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="lab" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-fuchsia-300">04 / SYSTEM LAB</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">استكشف بنية النظام</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">واجهة تفاعلية مبسطة توضّح كيف أفكر في بناء تطبيق يعتمد على نموذج ذكاء اصطناعي وأدوات وبيانات.</p>
          </div>

          <div className="glass rounded-3xl p-5 md:p-8">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {architecture.map((layer, index) => {
                const Icon = layer.icon;
                const active = activeLayer === layer.id;
                return (
                  <div key={layer.id} className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      aria-pressed={active}
                      className={active
                        ? "min-h-32 w-full rounded-2xl border border-cyan-300/40 bg-cyan-300/[0.09] p-4 text-right"
                        : "min-h-32 w-full rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-right transition hover:border-white/25"}
                    >
                      <Icon size={22} className={active ? "text-cyan-200" : "text-white/45"} />
                      <div className="mt-4 text-sm font-semibold text-white">{layer.label}</div>
                      <div className="mt-1 text-[10px] tracking-[0.16em] text-white/35">{layer.subtitle}</div>
                    </button>
                    {index < architecture.length - 1 && <span className="hidden text-white/20 lg:block">→</span>}
                  </div>
                );
              })}
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
                <Sparkles size={15} />
                {selectedLayer.label}
              </div>
              <p className="mt-3 text-sm leading-7 text-white/65">{selectedLayer.detail}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <Database className="text-cyan-200" size={20} />
              <h3 className="mt-3 text-sm font-semibold text-white">البيانات أولاً</h3>
              <p className="mt-2 text-xs leading-6 text-white/45">حدد ما الذي يجب تخزينه، ولماذا، ومدة الاحتفاظ به.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <LockKeyhole className="text-fuchsia-200" size={20} />
              <h3 className="mt-3 text-sm font-semibold text-white">أقل صلاحية</h3>
              <p className="mt-2 text-xs leading-6 text-white/45">لا تمنح المكوّن وصولاً أوسع مما تتطلبه وظيفته.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <Terminal className="text-emerald-200" size={20} />
              <h3 className="mt-3 text-sm font-semibold text-white">قابلية الاختبار</h3>
              <p className="mt-2 text-xs leading-6 text-white/45">كل تدفق يجب أن يمتلك مدخلات ومخرجات وحالات فشل واضحة.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-3xl border border-cyan-300/15 bg-gradient-to-l from-cyan-300/[0.07] via-white/[0.025] to-fuchsia-300/[0.05] p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-cyan-200"><Bot size={15} /> INTERACTIVE ASSISTANT</div>
            <h2 className="mt-3 text-xl font-bold text-white">هل تريد فهم مشروع أو فكرة تقنية؟</h2>
            <p className="mt-2 text-sm leading-6 text-white/55">استخدم المساعد الموجود أسفل الشاشة واسأله عن المشاريع أو البنية أو الأدوات.</p>
          </div>
          <a href="#contact" className="inline-flex w-fit items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200">
            ابدأ طلباً تقنياً <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <Modal
        open={!!activeProject}
        title={activeProject?.title || ""}
        onClose={() => setActiveProject(null)}
      >
        {activeProject && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-1 text-xs text-cyan-100">{activeProject.state}</span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55">{activeProject.ownership}</span>
            </div>
            <p className="text-sm leading-7 text-white/65">{activeProject.description}</p>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="text-xs font-semibold text-cyan-200">المشكلة / السؤال</h4>
                <p className="mt-2 text-sm leading-7 text-white/60">{activeProject.problem}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="text-xs font-semibold text-cyan-200">المقاربة التقنية</h4>
                <p className="mt-2 text-sm leading-7 text-white/60">{activeProject.approach}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <h4 className="text-xs font-semibold text-cyan-200">الخطوة التالية</h4>
              <p className="mt-2 text-sm leading-7 text-white/60">{activeProject.next}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeProject.stack.map((tag) => <span key={tag} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/55">{tag}</span>)}
            </div>
            {activeProject.url && (
              <a href={activeProject.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/25 bg-cyan-300/[0.07] px-4 py-3 text-sm text-cyan-100 hover:bg-cyan-300/[0.12]">
                فتح المصدر <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
