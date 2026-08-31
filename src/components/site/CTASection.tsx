"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

export function CTASection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy-950 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/15 blur-[110px]"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
            لنبدأ العمل معاً
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">
            جاهزون نُطلق علامتك التجارية نحو
            <span className="text-gradient-gold"> النجاح القادم؟</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted">
            احجز جلسة استشارية مجانية مع فريقنا، وسنعود إليك خلال يوم عمل
            واحد بخطة أولية مخصصة لمشروعك.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton
              as="a"
              href="mailto:info@beharsharq.com"
              className="bg-gold-500 text-navy-950 shadow-[0_0_40px_-10px_rgba(242,130,4,0.7)] hover:bg-gold-400"
            >
              <Mail size={17} />
              راسلنا الآن
              <ArrowLeft size={17} />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="tel:+9665XXXXXXXX"
              className="glass text-foreground hover:bg-white/10"
            >
              <Phone size={17} />
              اتصل بنا
            </MagneticButton>
          </div>

          <p className="mt-6 text-xs text-muted-2">
            info@beharsharq.com · +966 5X XXX XXXX
          </p>
        </Reveal>
      </div>
    </section>
  );
}
