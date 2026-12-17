"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring
} from "motion/react";

import { Button } from "@/components/ui/button";
import { projects } from "../content.js";
import SectionRule from "./SectionRule.jsx";
import { usePrefersReducedMotion } from "../useReducedMotion.js";

export default function WorkIndex({ onOpenProject, onPreview }) {
  const listRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.8", "end 0.35"]
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.3
  });

  return (
    <section className="work" id="work" aria-labelledby="workTitle">
      <SectionRule />
      <div className="section-head">
        <div>
          <p className="eyebrow">01 — Selected works</p>
          <h2 id="workTitle">Index, 2019 — 2026</h2>
        </div>
        <p className="head-note">Six projects. Open any row for the brief, the site and the numbers.</p>
      </div>

      <div className="works-wrap" ref={listRef}>
        <div className="works-rule" aria-hidden="true">
          <motion.span style={{ scaleX: reduceMotion ? 1 : scaleX }} />
        </div>
        <ul className="works" role="list">
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              className="work-item"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
            >
              <motion.div
                className="work-clip"
                variants={{
                  hidden: { clipPath: "inset(0 100% 0 0)" },
                  visible: {
                    clipPath: "inset(0 0% 0 0)",
                    transition: {
                      duration: 0.85,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1]
                    }
                  }
                }}
              >
                <Button
                  type="button"
                  variant="ghost"
                  className="work-row h-auto whitespace-normal rounded-none focus-visible:ring-0"
                  data-project={project.id}
                  onClick={(event) => onOpenProject(project.id, event.currentTarget)}
                  onPointerMove={(event) => onPreview(project.id, event.clientX, event.clientY)}
                  onPointerLeave={() => onPreview(null)}
                >
                  <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                  <span className="name">{project.title}</span>
                  <span className="kind">{project.kind}</span>
                  <span className="place">{project.place}</span>
                  <span className="year">{project.year}</span>
                </Button>
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
