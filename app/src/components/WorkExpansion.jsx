"use client";

import { motion } from "motion/react";

import { projects } from "../content.js";

export default function WorkExpansion({ project, onClose, reduceMotion = false }) {
  const awardProject = project.award
    ? projects.find((item) => item.award === project.award)
    : null;

  return (
    <motion.article
      id="work-expansion"
      className="work-expansion"
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.3,
        layout: {
          duration: reduceMotion ? 0 : 0.5,
          ease: [0.22, 1, 0.36, 1]
        }
      }}
    >
      <div className="expansion-head">
        <p className="kicker">
          <span className="kicker-line" aria-hidden="true" />
          <span>
            Selected work · {project.number} · {project.type}
          </span>
        </p>
        <button
          type="button"
          className="expansion-close"
          onClick={onClose}
          aria-label={`Close ${project.title}`}
        >
          Close
        </button>
      </div>

      <div className="expansion-grid">
        <motion.div
          className="expansion-image"
          layoutId={`work-image-${project.id}`}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 240, damping: 30 }
          }
        >
          <img src={project.image.src} alt={project.alt} />
        </motion.div>

        <div className="expansion-body">
          <h3 className="expansion-title">{project.title}</h3>
          <p className="expansion-brief">{project.brief}</p>

          <dl className="expansion-facts">
            <div>
              <dt>Site</dt>
              <dd>
                {project.site ?? (
                  <span className="flag">
                    Site notes not recorded in the source data — add them in
                    content.js.
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt>Area</dt>
              <dd>{project.area}</dd>
            </div>
            <div>
              <dt>Materials</dt>
              <dd>{project.materials}</dd>
            </div>
            <div>
              <dt>Coordinates</dt>
              <dd>
                <span className="mono">{project.coords}</span>{" "}
                <span className="flag-inline">{project.coordNote}</span>
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
            <div>
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>Award</dt>
              <dd>
                {project.award ? (
                  awardProject ? (
                    <a className="text-link" href={`#work-${awardProject.id}`}>
                      {project.award}
                    </a>
                  ) : (
                    project.award
                  )
                ) : (
                  "None recorded"
                )}
              </dd>
            </div>
            <div>
              <dt>Photographer</dt>
              <dd>
                {project.photographer}. Reference imagery, not built work.
              </dd>
            </div>
          </dl>

          {project.filter === "churches" && !project.plan ? (
            <p className="flag-note">
              Plan drawing not in the source data; the SVG mask effect is
              skipped rather than faking a drawing.
            </p>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
