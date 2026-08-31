"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Megaphone,
  PenTool,
  Search,
  Share2,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const SERVICES: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Megaphone,
    title: "التسويق الرقمي",
    desc: "استراتيجيات تسويقية مبنية على البيانات تصل بعلامتك للجمهور الصحيح في الوقت الصحيح.",
  },
  {
    icon: PenTool,
    title: "الهوية البصرية",
    desc: "تصميم هويات بصرية متكاملة — من الشعار إلى دليل العلامة — تعكس شخصية مشروعك.",
  },
  {
    icon: Share2,
    title: "إدارة السوشيال ميديا",
    desc: "إدارة احترافية للمنصات مع محتوى يومي يبني مجتمعاً حقيقياً حول علامتك.",
  },
  {
    icon: BarChart3,
    title: "الإعلانات الممولة",
    desc: "حملات إعلانية مدروسة على منصات متعددة، بتحسين مستمر لأقصى عائد على الإنفاق.",
  },
  {
    icon: Video,
    title: "إنتاج المحتوى والفيديو",
    desc: "محتوى بصري احترافي — تصوير، مونتاج، وموشن جرافيك — يوقف التمرير ويترك أثراً.",
  },
  {
    icon: Search,
    title: "تحسين محركات البحث",
    desc: "تهيئة تقنية ومحتوى مدروس ليظهر موقعك في الصفحة الأولى لنتائج البحث.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-navy-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
            خدماتنا
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">
            كل ما تحتاجه علامتك في مكان واحد
          </h2>
          <p className="mt-4 text-muted">
            فريق متكامل من الاستراتيجيين والمصممين والمسوّقين يعمل على مشروعك
            من الفكرة حتى النتيجة القابلة للقياس.
          </p>
        </Reveal>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <RevealItem key={service.title}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass group relative h-full overflow-hidden rounded-2xl p-7"
              >
                <div
                  className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-gold-500/0 blur-2xl transition-colors duration-500 group-hover:bg-gold-500/20"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gold-500/10 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                    <service.icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-muted">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
