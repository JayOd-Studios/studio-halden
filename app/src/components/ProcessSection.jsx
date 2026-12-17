"use client";

import { useRef } from "react";
import { TracingBeam } from "@/components/ui/tracing-beam";

import { steps } from "../content.js";
import { gsap, useGSAP } from "../gsap.js";
import { usePrefersReducedMotion } from "../useReducedMotion.js";
import Kicker from "./Kicker.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function ProcessSection() {
  const ref = useRef(null);
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const stages = gsap.utils.toArray(".process-stage");
      if (reduceMotion) {
        gsap.set(stages, { opacity: 1, y: 0 });
        return;
      }
      stages.forEach((stage) => {
        gsap.fromTo(
          stage,
          { opacity: 0.28 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 80%",
              end: "top 38%",
              scrub: true
            }
          }
        );
      });
    },
    { scope: ref, dependencies: [reduceMotion] }
  );

  return (
    <section
      className="section process-section"
      id="process"
      aria-labelledby="processTitle"
      ref={ref}
    >
      <div className="section-head">
        <Kicker>03 — Process</Kicker>
        <SectionHeading id="processTitle" text="Four stages, in order." />
        <div className="process-intro">
          <p className="lede">
            No stage is skipped. The site is walked before anything is drawn,
            and the drawing is not finished until it has been built once in
            cardboard.
          </p>
          <p className="section-note">
            TracingBeam is used here instead of ScrollStack: the four stages
            have no real model photography to carry stacked cards. ScrollStack
            is installed but not used.
          </p>
        </div>
      </div>

      <TracingBeam className="process-beam">
        <ol className="process-list">
          {steps.map((step, index) => (
            <li className="process-stage" key={step.title}>
              <span className="stage-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="stage-title">{step.title}</h3>
              <p className="stage-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </TracingBeam>

      <p className="section-note process-foot">
        Stage notes are sample copy. Process photography and model/built photo
        pairs are not in the source data; Aceternity Compare is skipped.
      </p>
    </section>
  );
}
