"use client";

import { motion } from "motion/react";

export default function SectionRule() {
  return (
    <motion.div
      className="section-rule"
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
