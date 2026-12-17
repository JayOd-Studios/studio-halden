"use client";

import { motion } from "motion/react";

import { CountUp } from "@/components/magicui/count-up";
import { steps } from "../content.js";
import SectionRule from "./SectionRule.jsx";

export default function ProcessSection() {
  return (
    <section className="process" id="process" aria-labelledby="processTitle">
      <SectionRule />
      <div className="section-head">
        <div>
          <p className="eyebrow">03 — Process</p>
          <h2 id="processTitle">Four stages, no surprises.</h2>
        </div>
      </div>

      <ol className="steps" role="list">
        {steps.map((step, index) => (
          <motion.li
            key={step.title}
            className="step-item"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.div
              className="step-clip"
              variants={{
                hidden: { clipPath: "inset(0 0 100% 0)" },
                visible: {
                  clipPath: "inset(0 0 0% 0)",
                  transition: {
                    duration: 0.8,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1]
                  }
                }
              }}
            >
              <p className="step-num" aria-hidden="true">
                <CountUp from={0} to={index + 1} pad={2} />
              </p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </motion.div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
