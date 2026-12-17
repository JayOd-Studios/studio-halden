"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";

import ContactSection from "./components/ContactSection.jsx";
import DraftingRail from "./components/DraftingRail.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import HoverPreview from "./components/HoverPreview.jsx";
import ProcessSection from "./components/ProcessSection.jsx";
import ProjectDialog from "./components/ProjectDialog.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import StudioSection from "./components/StudioSection.jsx";
import WorkIndex from "./components/WorkIndex.jsx";
import { usePrefersReducedMotion } from "./useReducedMotion.js";

export default function App() {
  const reduceMotion = usePrefersReducedMotion();
  const [inLocalGallery, setInLocalGallery] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [preview, setPreview] = useState(null);
  const [previewEnabled, setPreviewEnabled] = useState(false);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setInLocalGallery(
      !window.location.hostname.endsWith(".github.io") &&
      window.location.pathname.includes("/studio-halden/")
    );
    setPreviewEnabled(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }, []);

  useEffect(() => {
    const clearPreview = () => setPreview(null);
    window.addEventListener("scroll", clearPreview, { passive: true });
    return () => window.removeEventListener("scroll", clearPreview);
  }, []);

  useEffect(() => {
    if (!activeId) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    closeBtnRef.current?.focus();
  }, [activeId]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  function openProject(id, trigger) {
    lastTriggerRef.current = trigger;
    setPreview(null);
    setActiveId(id);
  }

  function finishClose() {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.classList.remove("is-closing");
      if (dialog.open && typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
    setActiveId(null);
    lastTriggerRef.current?.focus();
  }

  function closeProject() {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      setActiveId(null);
      return;
    }
    if (dialog.classList.contains("is-closing")) return;

    if (reduceMotion || typeof dialog.close !== "function") {
      finishClose();
      return;
    }

    dialog.classList.add("is-closing");
    closeTimerRef.current = window.setTimeout(finishClose, 200);
  }

  function handlePreview(id, x, y) {
    if (!id || !previewEnabled || reduceMotion) {
      setPreview(null);
      return;
    }

    const px = Math.min(window.innerWidth - 130, Math.max(130, x));
    const py = Math.min(window.innerHeight - 90, Math.max(90, y));
    setPreview({ id, x: px, y: py });
  }

  function handleNativeClose() {
    const dialog = dialogRef.current;
    if (dialog) dialog.classList.remove("is-closing");
    setActiveId(null);
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      {inLocalGallery && (
        <a className="back-gallery" href="../index.html">
          <span aria-hidden="true">←</span> All samples
        </a>
      )}
      <DraftingRail />
      <Header />
      <main id="main">
        <Hero />
        <WorkIndex onOpenProject={openProject} onPreview={handlePreview} />
        <StudioSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <HoverPreview preview={preview} />
      <ProjectDialog
        activeId={activeId}
        dialogRef={dialogRef}
        closeBtnRef={closeBtnRef}
        onClose={closeProject}
        onCancel={(event) => {
          event.preventDefault();
          closeProject();
        }}
        onBackdrop={(event) => {
          if (event.target === event.currentTarget) closeProject();
        }}
        onNativeClose={handleNativeClose}
      />
    </MotionConfig>
  );
}
