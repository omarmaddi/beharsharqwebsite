"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href="#contact"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.4, duration: 0.5 }}
      className="fixed bottom-6 left-6 z-40 grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30"
      aria-label="تواصل معنا عبر واتساب"
    >
      {!shouldReduceMotion && (
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" />
      )}
      <MessageCircle size={26} fill="white" className="relative text-[#25D366]" />
    </motion.a>
  );
}
