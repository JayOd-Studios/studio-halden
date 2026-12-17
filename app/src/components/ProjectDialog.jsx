"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { projects } from "../content.js";

export default function ProjectDialog({
  activeId,
  dialogRef,
  closeBtnRef,
  onClose,
  onCancel,
  onBackdrop,
  onNativeClose
}) {
  const project = activeId
    ? projects.find((item) => item.id === activeId)
    : null;

  return (
    <dialog
      className="dialog"
      id="projectDialog"
      aria-labelledby="dlgTitle"
      ref={dialogRef}
      onCancel={onCancel}
      onClick={onBackdrop}
      onClose={onNativeClose}
    >
      <div className="dialog-inner">
        <Button
          ref={closeBtnRef}
          variant="ghost"
          size="icon"
          className="dlg-close rounded-full font-normal hover:bg-transparent focus-visible:ring-0"
          id="dlgClose"
          type="button"
          onClick={onClose}
          aria-label="Close project"
        >
          <span aria-hidden="true">×</span>
        </Button>
        <div className="plate" id="dlgPlate" aria-hidden="true">
          {project && (
            <Image
              id="dlgImg"
              src={project.image}
              alt=""
              width={1600}
              height={1000}
            />
          )}
        </div>
        <p className="eyebrow" id="dlgMeta">{project?.meta || ""}</p>
        <h2 id="dlgTitle">{project?.title || ""}</h2>
        <p className="dlg-copy" id="dlgCopy">{project?.copy || ""}</p>
        <dl className="dlg-facts" id="dlgFacts">
          {project?.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="dlg-foot">Sample project sheet — photography is reference imagery, not built work.</p>
      </div>
    </dialog>
  );
}
