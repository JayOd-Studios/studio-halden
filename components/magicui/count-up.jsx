"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/app/src/useReducedMotion";

export function CountUp({ from = 0, to, pad = 0, className }) {
  const ref = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(to);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (!isInView || reduceMotion) {
      setDisplay(to);
      return;
    }

    const controls = animate(from, to, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, from, to]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {String(display).padStart(pad, "0")}
    </span>
  );
}
