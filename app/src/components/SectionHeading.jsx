"use client";

import ScrollFloat from "@/components/ScrollFloat";

export default function SectionHeading({ id, text, className = "" }) {
  return (
    <ScrollFloat
      id={id}
      containerClassName={`section-title-wrap ${className}`.trim()}
      textClassName="section-title"
      effect="float"
      splitBy="chars"
      direction="up"
      order="start"
      animationDuration={0.9}
      ease="power2.out"
      scrollStart="top 88%"
      scrollEnd="bottom 55%"
      stagger={0.022}
      distance={64}
      stretch={1.15}
      smoothing={0.15}
    >
      {text}
    </ScrollFloat>
  );
}
