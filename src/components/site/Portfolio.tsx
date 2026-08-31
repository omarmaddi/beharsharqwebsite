"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const PROJECTS = [
  {
    tag: "هوية بصرية",
    title: "إطلاق علامة في قطاع الأزياء",
    gradient: "from-gold-600/40 via-navy-800 to-navy-950",
  },
  {
    tag: "حملة إعلانية",
    title: "حملة أداء لمتجر إلكتروني",
    gradient: "from-navy-500/50 via-navy-800 to-navy-950",
  },
  {
    tag: "سوشيال ميديا",
    title: "إدارة محتوى لمطعم فاخر",
    gradient: "from-gold-500/30 via-navy-700 to-navy-950",
  },
  {
    tag: "تصميم موقع",
    title: "منصة حجز لعيادة طبية",
    gradient: "from-navy-400/40 via-navy-800 to-navy-950",
  },
  {
    tag: "إنتاج فيديو",
    title: "إعلان تشويقي لتطبيق توصيل",
    gradient: "from-gold-600/35 via-navy-700 to-navy-950",
  },
  {
    tag: "استراتيجية تسويق",
    title: "دخول سوق جديد لمطور عقاري",
    gradient: "from-navy-500/40 via-navy-800 to-navy-950",
  },
];

export function Portfolio() {
  return (
    <section id="work" className="relative bg-navy-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
            أعمالنا
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">
            نماذج من مشاريعنا
          </h2>
          <p className="mt-4 text-muted">
            عينات توضيحية لأنماط المشاريع التي ننفذها — سيتم استبدالها بأعمال
            حقيقية وشعارات عملاء بمجرد توفرها.
          </p>
        </Reveal>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <RevealItem key={project.title}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border-soft"
              >
                <div
                  className={`relative flex aspect-[4/3] items-end bg-gradient-to-br p-6 ${project.gradient}`}
                >
                  <div
                    className="absolute inset-0 opacity-40 mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.5), transparent 40%)",
                    }}
                    aria-hidden="true"
                  />
                  <div
                    className="absolute -inset-x-full bottom-0 h-1/2 -skew-y-6 bg-white/10 opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <span className="inline-block rounded-full bg-navy-950/60 px-3 py-1 text-[11px] font-semibold text-gold-300 backdrop-blur">
                      {project.tag}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-foreground">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-navy-900/60 px-6 py-4">
                  <span className="text-xs text-muted">عرض تفاصيل المشروع</span>
                  <ArrowLeft
                    size={16}
                    className="text-gold-400 transition-transform duration-300 group-hover:-translate-x-1"
                  />
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
