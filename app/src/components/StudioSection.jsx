"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import VariableProximity from "@/components/VariableProximity";
import { ParallaxImage } from "@/components/ui/parallax-scroll";
import { MotionGrid, MotionGridCells } from "@animate-ui/react/primitives/motion-grid";

import { projects, studio, studioPhoto } from "../content.js";
import Kicker from "./Kicker.jsx";

const COLS = 12;
const FINAL_FRAME = [
  [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0],
  [1, 3], [2, 3], [3, 3], [4, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3],
  [1, 1], [1, 2],
  [10, 1], [10, 2],
  [5, 1], [5, 2],
  [3, 2], [4, 2]
];
const INTRO_FRAMES = [
  FINAL_FRAME.slice(0, 6),
  FINAL_FRAME.slice(0, 14),
  FINAL_FRAME.filter(([, y]) => y === 0 || y === 3),
  FINAL_FRAME.filter(([x]) => x !== 5 || false),
  FINAL_FRAME.filter(([x, y]) => !(x === 5 && y === 2)),
  FINAL_FRAME
];
const GRID_STEP = 240;

export default function StudioSection() {
  const vpRef = useRef(null);
  const factsRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(factsRef, { once: true, amount: 0.25 });
  const [gridDone, setGridDone] = useState(false);

  useEffect(() => {
    if (!inView || gridDone || reduceMotion) return undefined;
    const timer = window.setTimeout(
      () => setGridDone(true),
      GRID_STEP * (INTRO_FRAMES.length - 1) + 80
    );
    return () => window.clearTimeout(timer);
  }, [inView, gridDone, reduceMotion]);

  const showFinalGrid = gridDone || reduceMotion;

  return (
    <section className="section studio-section" id="studio" aria-labelledby="studioTitle">
      <div className="section-head">
        <Kicker>02 — The studio</Kicker>
        <h2 id="studioTitle" className="sr-only">
          Small on purpose.
        </h2>
        <div className="vp-wrap" ref={vpRef}>
          <VariableProximity
            label="Small on purpose."
            className="vp-heading"
            containerRef={vpRef}
            fromFontVariationSettings="'wght' 350"
            toFontVariationSettings="'wght' 560"
            radius={170}
            falloff="gaussian"
            smoothing={0.18}
          />
        </div>
        <p className="lede studio-lede">
          Seven people in two rooms: Oslo and Ålesund. We take few projects,
          model them by hand, and stay on site until the last detail is
          settled.
        </p>
      </div>

      <div className="studio-grid">
        <div className="studio-photo-col">
          <ParallaxImage
            src={studioPhoto.src}
            alt={studioPhoto.alt}
            caption={studioPhoto.caption}
            credit={studioPhoto.credit}
            className="studio-frame"
            imageClassName="studio-img"
            strength={36}
          />
        </div>

        <div className="studio-facts-col" ref={factsRef}>
          <MotionGrid
            key={showFinalGrid ? "final" : "intro"}
            gridSize={[COLS, 4]}
            frames={showFinalGrid ? [FINAL_FRAME] : INTRO_FRAMES}
            duration={GRID_STEP}
            animate={inView && !gridDone && !reduceMotion}
            className="studio-grid-motion"
            aria-hidden="true"
          >
            <MotionGridCells
              activeProps={{ className: "mg-cell is-active" }}
              inactiveProps={{ className: "mg-cell" }}
            />
          </MotionGrid>

          <dl className="studio-facts">
            <div>
              <dt>Founded</dt>
              <dd>{studio.founded}</dd>
            </div>
            <div>
              <dt>People</dt>
              <dd>Seven, including two model-makers</dd>
            </div>
            <div>
              <dt>Studios</dt>
              <dd>{studio.studios}</dd>
            </div>
            <div>
              <dt>Awards</dt>
              <dd className="award-values">
                {studio.awards.map((award) => {
                  const project = projects.find(
                    (item) => item.id === award.projectId
                  );
                  return (
                    <span key={award.label}>
                      <a className="text-link" href={`#work-${award.projectId}`}>
                        {award.label}
                      </a>
                      {project ? (
                        <span className="award-project">
                          {" "}
                          — {project.title}
                        </span>
                      ) : null}
                    </span>
                  );
                })}
              </dd>
            </div>
          </dl>

          <div className="partners">
            <p className="kicker">
              <span className="kicker-line" aria-hidden="true" />
              <span>People</span>
            </p>
            <ul className="partner-list">
              {studio.partners.map((person, index) => (
                <li key={`${person.role}-${index}`}>
                  <span className="partner-role">{person.role}</span>
                  {person.name ? (
                    <span className="partner-name">{person.name}</span>
                  ) : (
                    <span className="partner-flag">
                      Name not recorded — data needed.
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="section-note">{studio.partnerNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
