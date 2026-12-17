"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";

import ContactSection from "./components/ContactSection.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProcessSection from "./components/ProcessSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import StudioSection from "./components/StudioSection.jsx";
import WorkIndex from "./components/WorkIndex.jsx";
import { gsap, useGSAP } from "./gsap.js";

const sectionIds = ["work", "studio", "process", "contact"];

export default function App() {
  const pageRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionIds.indexOf(entry.target.id);
            if (index >= 0) setActiveIndex(index);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".bg-stone",
          { opacity: 0 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".page-shell",
              start: "top top",
              end: "bottom bottom",
              scrub: true
            }
          }
        );
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".bg-stone", { opacity: 0 });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const onNavigate = (index) => {
    const id = sectionIds[index];
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    setActiveIndex(index);
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start"
    });
  };

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="page-shell" ref={pageRef}>
        <div className="bg-stone" aria-hidden="true" />
        <a className="skip-link" href="#work">
          Skip to selected works
        </a>
        <Header activeIndex={activeIndex} onNavigate={onNavigate} />
        <main className="page-main" id="main">
          <Hero />
          <WorkIndex />
          <StudioSection />
          <ProcessSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
