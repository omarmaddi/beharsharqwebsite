"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Lightbulb, LineChart, Rocket, Target } from "lucide-react";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    icon: Lightbulb,
    title: "الاكتشاف",
    desc: "نغوص في تفاصيل مشروعك وجمهورك وسوقك قبل أن نرسم أي خطوة.",
  },
  {
    icon: Target,
    title: "الاستراتيجية",
    desc: "نبني خطة تسويقية واضحة الأهداف، مبنية على بيانات لا تخمين.",
  },
  {
    icon: Rocket,
    title: "التنفيذ",
    desc: "فريق إبداعي وتقني ينفّذ الحملة بجودة عالية وسرعة محسوبة.",
  },
  {
    icon: LineChart,
    title: "القياس والنمو",
    desc: "نتابع النتائج أولاً بأول ونُحسّن الأداء باستمرار لتحقيق نمو حقيقي.",
  },
];

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
  });

  return (
    <section id="process" className="relative bg-navy-900/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
            منهجيتنا
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">
            رحلة واضحة من الفكرة إلى النتيجة
          </h2>
        </Reveal>

        <div ref={sectionRef} className="relative mt-20">
          <div className="absolute inset-x-0 top-6 hidden h-px bg-white/10 lg:block" />
          <motion.div
            style={{ scaleX: lineProgress }}
            className="absolute inset-x-0 top-6 hidden h-px origin-right bg-gradient-to-l from-gold-500 via-gold-400 to-transparent lg:block"
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1} className="relative">
                <div className="relative z-10 mb-5 grid h-12 w-12 place-items-center rounded-full border border-gold-500/40 bg-navy-950 text-gold-400">
                  <step.icon size={20} />
                </div>
                <span className="absolute -top-1 right-14 text-4xl font-extrabold text-white/5 lg:block hidden">
                  0{i + 1}
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {step.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
