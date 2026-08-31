"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ChevronDown, Sparkles } from "lucide-react";
import { AnimatedBackground } from "./AnimatedBackground";
import { MagneticButton } from "./MagneticButton";

const HEADLINE_LINES = ["نصنع علامات تجارية", "تُبحر نحو النجاح"];

const BADGES = [
  { label: "+150 مشروع ناجح", delay: 0 },
  { label: "عملاء في 6 دول", delay: 0.4 },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950"
    >
      <AnimatedBackground />
      <div className="bg-noise pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-32">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-gold-300"
          >
            <Sparkles size={14} />
            وكالة تسويق وإعلان متكاملة
          </motion.div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.25] tracking-tight text-foreground sm:text-6xl sm:leading-[1.2]">
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: shouldReduceMotion ? 0 : "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15 + i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={i === 1 ? "block text-gradient-gold" : "block"}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 max-w-2xl text-balance text-base leading-8 text-muted sm:text-lg"
          >
            بحار الشرق وكالة تسويق وإعلان تُحوّل الأفكار إلى استراتيجيات
            نتائجها تُقاس: هوية بصرية، محتوى، إعلانات مدفوعة، وإدارة سوشيال
            ميديا — كل ذلك مبني على بيانات حقيقية ورؤية إبداعية واضحة.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <MagneticButton
              as="a"
              href="#contact"
              className="bg-gold-500 text-navy-950 shadow-[0_0_40px_-10px_rgba(242,130,4,0.7)] hover:bg-gold-400"
            >
              احجز استشارتك المجانية
              <ArrowLeft size={17} />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#work"
              className="glass text-foreground hover:bg-white/10"
            >
              شاهد أعمالنا
            </MagneticButton>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-1/3 hidden justify-between px-4 sm:flex lg:px-0">
          {BADGES.map((badge) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="glass pointer-events-auto animate-float rounded-2xl px-4 py-3 text-xs font-semibold text-foreground"
              style={
                shouldReduceMotion
                  ? { animation: "none" }
                  : { animationDelay: `${badge.delay}s` }
              }
            >
              {badge.label}
            </motion.div>
          ))}
        </div>
      </div>

      <motion.a
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="absolute inset-x-0 bottom-8 z-10 mx-auto grid w-fit cursor-pointer place-items-center gap-1 text-muted transition-colors hover:text-gold-300"
        aria-label="انتقل إلى قسم الخدمات"
      >
        <span className="text-[11px] font-medium tracking-widest">
          اكتشف المزيد
        </span>
        <motion.span
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
