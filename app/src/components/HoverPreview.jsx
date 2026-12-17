"use client";

import { AnimatePresence, motion } from "motion/react";

export default function HoverPreview({ project, hidden = false, reduceMotion = false }) {
  if (!project || hidden) return null;

  return (
    <aside className="work-preview" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.figure
          key={project.id}
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
          transition={{
            duration: reduceMotion ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <motion.div
            className="work-preview-img"
            layoutId={`work-image-${project.id}`}
            transition={{ type: "spring", stiffness: 240, damping: 30 }}
          >
            <img src={project.image.src} alt="" />
          </motion.div>
          <figcaption>
            <span className="preview-title">{project.title}</span>
            <span className="preview-meta">
              {project.place} · {project.year}
            </span>
            <span className="preview-coords">{project.coords}</span>
            <span className="preview-credit">
              Photograph by {project.photographer}
            </span>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </aside>
  );
}
