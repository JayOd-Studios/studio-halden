"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export const TracingBeam = ({ children, className }) => {
  const ref = useRef(null);
  const contentRef = useRef(null);
  const [svgHeight, setSvgHeight] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.6"]
  });
  const draw = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useEffect(() => {
    const node = contentRef.current;
    if (!node) return undefined;
    const measure = () => setSvgHeight(node.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className={cn("relative mx-auto h-full w-full max-w-4xl", className)}
    >
      <div className="tb-rail absolute top-0 left-0" aria-hidden="true">
        <span className="tb-dot" />
        <svg
          viewBox={`0 0 20 ${Math.max(svgHeight, 1)}`}
          width="20"
          height={svgHeight}
          className="block"
          aria-hidden="true"
        >
          <path
            d={`M 10 0 V ${svgHeight}`}
            fill="none"
            stroke="var(--line)"
            strokeWidth="1"
          />
          <motion.path
            d={`M 10 0 V ${svgHeight}`}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.2"
            pathLength="1"
            strokeDasharray="1"
            style={{ strokeDashoffset: reduce ? 0 : draw }}
          />
        </svg>
      </div>
      <div ref={contentRef}>{children}</div>
    </motion.div>
  );
};
