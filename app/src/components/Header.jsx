"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "../useReducedMotion.js";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const btnRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    const nav = navRef.current;
    let animation;
    if (!reduceMotion && nav && typeof nav.animate === "function") {
      animation = nav.animate(
        [
          { opacity: 0, transform: "translateY(-6px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      btnRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      animation?.cancel();
    };
  }, [menuOpen, reduceMotion]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="head">
      <div className="head-row">
        <a className="mark" href="#top" onClick={closeMenu}>
          <span className="mark-name">Halden</span>
          <span className="mark-sub">Architecture · Oslo</span>
        </a>

        <nav
          ref={navRef}
          id="siteNav"
          aria-label="Sections"
          className={menuOpen ? "is-open" : ""}
        >
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#studio" onClick={closeMenu}>Studio</a>
          <a href="#process" onClick={closeMenu}>Process</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <Button
          ref={btnRef}
          variant="ghost"
          size="icon"
          className="menu-btn rounded-full hover:bg-transparent focus-visible:ring-0"
          id="menuBtn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="siteNav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="bars" aria-hidden="true"></span>
          <span className="sr">{menuOpen ? "Close menu" : "Open menu"}</span>
        </Button>
      </div>
    </header>
  );
}
