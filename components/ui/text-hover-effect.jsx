"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export const TextHoverEffect = ({ text, duration, className = "" }) => {
  const svgRef = useRef(null);
  const reduce = useReducedMotion();
  const [cursor, setCursor] = useState({ x: null, y: null });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (svgRef.current && cursor.x !== null && cursor.y !== null) {
      const svgRect = svgRef.current.getBoundingClientRect();
      const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
      const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
      setMaskPosition({
        cx: `${cxPercentage}%`,
        cy: `${cyPercentage}%`
      });
    }
  }, [cursor]);

  const textStyle = {
    fontFamily: "var(--serif)",
    fontWeight: 400,
    letterSpacing: "-0.04em"
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={`select-none ${className}`.trim()}
      style={{ pointerEvents: "all" }}
      role="img"
      aria-label={text}
    >
      <defs>
        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#b9ad97" />
              <stop offset="24%" stopColor="#8a7a62" />
              <stop offset="50%" stopColor="#3f4436" />
              <stop offset="76%" stopColor="#6c5d48" />
              <stop offset="100%" stopColor="#cdc7b7" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="28%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="textMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#revealMask)"
          />
        </mask>
      </defs>
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="74"
        strokeWidth="0.5"
        fill="transparent"
        stroke="var(--ink)"
        style={{ ...textStyle, opacity: 0 }}
      >
        {text}
      </text>
      <motion.text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="74"
        strokeWidth="0.5"
        fill="transparent"
        stroke="var(--timber)"
        style={textStyle}
        initial={reduce ? { strokeDashoffset: 0, strokeDasharray: 1000 } : { strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        transition={{ duration: reduce ? 0 : 2.4, ease: "easeInOut" }}
      >
        {text}
      </motion.text>
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="74"
        stroke="url(#textGradient)"
        strokeWidth="0.5"
        mask="url(#textMask)"
        fill="transparent"
        style={textStyle}
      >
        {text}
      </text>
    </svg>
  );
};
