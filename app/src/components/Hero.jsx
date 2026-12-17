"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform
} from "motion/react";

import heroImage from "../assets/halden-hero.webp";
import { usePrefersReducedMotion } from "../useReducedMotion.js";

const easeOut = [0.22, 1, 0.36, 1];

export default function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const smoothY = useSpring(y, { stiffness: 120, damping: 28, mass: 0.3 });

  const handleTilt = (event) => {
    if (
      reduceMotion ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-y", `${(x * 4).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--tilt-x", `${(-y * 4).toFixed(2)}deg`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
  };

  return (
    <section className="hero" id="top" aria-labelledby="heroTitle" ref={heroRef}>
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          Est. 2014 <span aria-hidden="true">·</span> Oslo, Norway
        </motion.p>
        <motion.h1
          id="heroTitle"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: easeOut }}
        >
          Buildings that hold their <em>silence.</em>
        </motion.h1>
        <motion.p
          className="lede"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: easeOut }}
        >
          We design houses, churches and small public buildings in wood, stone and light. Seven people, one studio, and a preference for doing less — carefully.
        </motion.p>
        <motion.div
          className="hero-foot"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: easeOut }}
        >
          <a className="arrow-link" href="#work">Selected works <span aria-hidden="true">↓</span></a>
          <p className="meta">58°09′N 8°01′E</p>
        </motion.div>
      </div>

      <motion.figure
        className="hero-art"
        style={{ y: reduceMotion ? 0 : smoothY }}
      >
        <motion.div
          className="plate"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.05, ease: easeOut }}
          onPointerMove={handleTilt}
          onPointerLeave={resetTilt}
        >
          <Image
            src={heroImage}
            alt="A modern church with pale angular walls and a tall slender spire against a blue sky."
            width={1200}
            height={1500}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
        <figcaption>Church in Voise, 2019. Reference photograph by Truls Brubakken.</figcaption>
      </motion.figure>
    </section>
  );
}
