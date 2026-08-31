"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <motion.svg
        width="40"
        height="40"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        initial={false}
        whileHover={shouldReduceMotion ? undefined : { rotate: 8, scale: 1.06 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
      >
        <defs>
          <radialGradient id="sunGlow" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#FFC470" />
            <stop offset="55%" stopColor="#F28204" />
            <stop offset="100%" stopColor="#A86107" />
          </radialGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#04102e" />
        <circle cx="32" cy="27" r="12" fill="url(#sunGlow)" />
        <path
          d="M4 42c6.5-6 13-6 19.5 0s13 6 19.5 0 13-6 19.5 0v9c-6.5 6-13 6-19.5 0s-13-6-19.5 0-13 6-19.5 0z"
          fill="#0a2361"
        />
        <path
          d="M4 51c6.5-6 13-6 19.5 0s13 6 19.5 0 13-6 19.5 0v7c-6.5 6-13 6-19.5 0s-13-6-19.5 0-13 6-19.5 0z"
          fill="#123166"
          opacity="0.8"
        />
      </motion.svg>

      {withWordmark && (
        <span className="flex flex-col leading-tight">
          <span className="text-lg font-extrabold tracking-tight text-foreground">
            بحار الشرق
          </span>
          <span className="text-[10px] font-medium tracking-[0.25em] text-gold-400">
            للتسويق والإعلان
          </span>
        </span>
      )}
    </div>
  );
}
