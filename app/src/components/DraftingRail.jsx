"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform
} from "motion/react";
import { usePrefersReducedMotion } from "../useReducedMotion.js";

export default function DraftingRail() {
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3
  });
  const top = useTransform(smooth, [0, 1], ["0%", "100%"]);

  if (reduceMotion) return null;

  return (
    <div className="drafting-rail" aria-hidden="true">
      <motion.span style={{ scaleY: smooth }} />
      <motion.i style={{ top }} />
    </div>
  );
}
