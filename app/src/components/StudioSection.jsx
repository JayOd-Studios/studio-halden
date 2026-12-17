"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { CountUp } from "@/components/magicui/count-up";
import studioImage from "../assets/halden-studio.webp";
import SectionRule from "./SectionRule.jsx";

export default function StudioSection() {
  return (
    <section className="studio" id="studio" aria-labelledby="studioTitle">
      <SectionRule />
      <motion.figure
        className="studio-art"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          className="plate"
          variants={{
            hidden: { clipPath: "inset(0 0 100% 0)" },
            visible: {
              clipPath: "inset(0 0 0% 0)",
              transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
            }
          }}
        >
          <Image
            src={studioImage}
            alt="Hands assembling an architectural model on a desk covered with plans."
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </motion.div>
        <figcaption>Atelier Nord, Oslo. Model study by Ron Lach.</figcaption>
      </motion.figure>

      <div className="studio-copy">
        <p className="eyebrow">02 — The studio</p>
        <h2 id="studioTitle">Small on purpose.</h2>
        <p className="statement">We take six projects a year, and each one is drawn by the people who will visit the site. That is the whole model.</p>
        <p>Studio Halden was founded in 2014 after ten years of working for larger offices. The work has stayed deliberately close to home: houses for people we know, a church restoration, a library that had to fit between two existing walls.</p>
        <dl className="facts">
          <div><dt>Founded</dt><dd><CountUp from={2000} to={2014} /></dd></div>
          <div><dt>People</dt><dd>Seven, including two model-makers</dd></div>
          <div><dt>Studios</dt><dd>Oslo and Ålesund</dd></div>
          <div><dt>Awards</dt><dd>Norsk Arkitekturpris 2021 · Treprisen 2024</dd></div>
        </dl>
      </div>
    </section>
  );
}
