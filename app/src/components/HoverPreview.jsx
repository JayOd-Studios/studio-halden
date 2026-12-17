"use client";

import Image from "next/image";

import { projects } from "../content.js";

export default function HoverPreview({ preview }) {
  const project = preview
    ? projects.find((item) => item.id === preview.id)
    : null;
  const fallback = projects[0];

  return (
    <div
      className={`hover-preview${preview ? " show" : ""}`}
      id="hoverPreview"
      aria-hidden="true"
      style={{
        left: preview ? preview.x : 0,
        top: preview ? preview.y : 0
      }}
    >
      <div className="plate" id="hoverPlate">
        <Image
          id="hoverImg"
          src={(project || fallback).image}
          alt=""
          width={1600}
          height={1000}
        />
      </div>
      <p id="hoverLabel">{project ? project.title : ""}</p>
    </div>
  );
}
