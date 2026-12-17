"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import FlowingMenu from "@/components/FlowingMenu";

import { filters, projects } from "../content.js";
import { gsap, ScrollTrigger, useGSAP } from "../gsap.js";
import { usePrefersReducedMotion } from "../useReducedMotion.js";
import Kicker from "./Kicker.jsx";
import SectionHeading from "./SectionHeading.jsx";
import HoverPreview from "./HoverPreview.jsx";
import WorkExpansion from "./WorkExpansion.jsx";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener?.("change", update);
    return () => mql.removeEventListener?.("change", update);
  }, [query]);

  return matches;
}

function replaceHash(hash) {
  if (typeof window === "undefined") return;
  const url = `${window.location.pathname}${window.location.search}${hash}`;
  window.history.replaceState(null, "", url);
}

export default function WorkIndex() {
  const sectionRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1180px)");
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("desc");
  const [openId, setOpenId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  const filtered = useMemo(() => {
    const list = projects.filter(
      (project) => filter === "all" || project.filter === filter
    );
    return [...list].sort((a, b) =>
      sort === "desc"
        ? Number(b.year) - Number(a.year)
        : Number(a.year) - Number(b.year)
    );
  }, [filter, sort]);

  const openInFilter = openId
    ? filtered.find((project) => project.id === openId)
    : null;
  const openProject = openInFilter ?? null;
  const openIndex = openProject ? filtered.indexOf(openProject) : -1;

  const hoverProject = hoveredId
    ? projects.find((project) => project.id === hoveredId) ?? null
    : null;
  const showPreview =
    isDesktop && isFinePointer && !reduceMotion && !openProject && hoverProject;

  const closeProject = () => {
    setOpenId(null);
    setHoveredId(null);
    replaceHash("");
  };

  const handleFilter = (value) => {
    setFilter(value);
    setHoveredId(null);
    if (openId) {
      const project = projects.find((item) => item.id === openId);
      const visible =
        project && (value === "all" || project.filter === value);
      if (!visible) {
        setOpenId(null);
        replaceHash("");
      }
    }
  };

  const handleSort = (value) => {
    setSort(value);
    setHoveredId(null);
  };

  const handleHover = (item) => {
    setHoveredId(item?.id ?? null);
  };

  const handleClick = (item, index, event) => {
    if (!item?.id) return;
    event?.preventDefault?.();
    const next = openId === item.id ? null : item.id;
    setOpenId(next);
    setHoveredId(null);
    replaceHash(next ? `#work-${next}` : "");
  };

  useEffect(() => {
    if (openId && !filtered.some((project) => project.id === openId)) {
      setOpenId(null);
      replaceHash("");
    }
  }, [filtered, openId]);

  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#work-")) return;
      const id = hash.slice("#work-".length);
      const project = projects.find((item) => item.id === id);
      if (!project) return;
      setFilter("all");
      setOpenId(id);
      setHoveredId(null);
      requestAnimationFrame(() => {
        const row = document.querySelector(`[data-project="${id}"]`);
        row?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start"
        });
      });
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [reduceMotion]);

  useEffect(() => {
    if (!openId) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenId(null);
        setHoveredId(null);
        replaceHash("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [filtered.length, filter, sort]);

  useGSAP(
    () => {
      const dividers = gsap.utils.toArray(".fm-divider");
      if (reduceMotion) {
        gsap.set(dividers, { scaleX: 1 });
        return;
      }
      dividers.forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true
            }
          }
        );
      });
    },
    {
      scope: sectionRef,
      dependencies: [filtered.length, filter, sort, reduceMotion]
    }
  );

  const menuItems = filtered.map((project) => ({
    id: project.id,
    number: project.number,
    text: project.title,
    meta: `${project.place}\n${project.year} · ${project.type}\n${project.status}\n${project.coords}`,
    image: project.image.src,
    link: `#work-${project.id}`
  }));

  return (
    <section
      className="section work-section"
      id="work"
      aria-labelledby="workTitle"
      ref={sectionRef}
    >
      <div className="section-head">
        <Kicker>Selected works · 2019—2026</Kicker>
        <SectionHeading id="workTitle" text="Selected works." />
        <div className="work-intro">
          <p className="lede">
            Six projects in stone, timber and light. Open any row for the
            brief, the site and the numbers.
          </p>
          <p className="section-note">
            Sample index. Site notes and plan drawings are not in the source
            data and are flagged in each open row.
          </p>
        </div>
      </div>

      <div className="work-controls">
        <div
          className="work-filters"
          role="group"
          aria-label="Filter projects by type"
        >
          {filters.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                className={`filter-btn${active ? " is-active" : ""}`}
                aria-pressed={active}
                onClick={() => handleFilter(item.value)}
              >
                {active ? (
                  <motion.span
                    className="filter-underline"
                    layoutId="filter-underline"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 320, damping: 32 }
                    }
                  />
                ) : null}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div
          className="work-sort"
          role="group"
          aria-label="Sort projects by year"
        >
          <span className="sort-label">Year</span>
          <button
            type="button"
            className={`sort-btn${sort === "desc" ? " is-active" : ""}`}
            aria-pressed={sort === "desc"}
            onClick={() => handleSort("desc")}
          >
            2026 → 2019
          </button>
          <span className="sort-sep" aria-hidden="true">
            /
          </span>
          <button
            type="button"
            className={`sort-btn${sort === "asc" ? " is-active" : ""}`}
            aria-pressed={sort === "asc"}
            onClick={() => handleSort("asc")}
          >
            2019 → 2026
          </button>
        </div>
      </div>

      <div className="work-stage">
        <div className="work-menu-wrap">
          <FlowingMenu
            items={menuItems}
            speed={13}
            direction="left"
            duration={0.55}
            stretch={0.35}
            magnet={0.2}
            bandInset={4}
            bandRadius={2}
            align="left"
            showIndex
            showArrow={false}
            dividers
            dimInactive={false}
            intro={false}
            imageShape="rounded"
            textColor="var(--ink)"
            bgColor="transparent"
            marqueeBgColor="var(--stone-2)"
            marqueeTextColor="var(--ink)"
            borderColor="var(--line)"
            activeIndex={openIndex}
            onItemClick={handleClick}
            onItemHover={handleHover}
            ariaLabel="Selected works index"
            className="work-menu"
            style={{ height: `${Math.max(filtered.length, 1) * 96}px` }}
          />
        </div>

        <HoverPreview
          project={hoverProject}
          hidden={!showPreview}
          reduceMotion={reduceMotion}
        />
      </div>

      <AnimatePresence initial={false} mode="wait">
        {openProject ? (
          <WorkExpansion
            key={openProject.id}
            project={openProject}
            onClose={closeProject}
            reduceMotion={reduceMotion}
          />
        ) : null}
      </AnimatePresence>

      <div className="work-fallbacks">
        {projects.map((project) => (
          <article
            key={project.id}
            id={`work-${project.id}`}
            className="work-fallback"
          >
            <p className="kicker">
              <span>{`${project.number} · ${project.type}`}</span>
            </p>
            <h3>{project.title}</h3>
            <img src={project.image.src} alt={project.alt} />
            <p>{project.brief}</p>
            <dl>
              <div>
                <dt>Site</dt>
                <dd>
                  Site notes not recorded in the source data — add them in
                  content.js.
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
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
              <div>
                <dt>Coordinates</dt>
                <dd>
                  {project.coords} ({project.coordNote})
                </dd>
              </div>
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt>Award</dt>
                <dd>{project.award ?? "None recorded"}</dd>
              </div>
              <div>
                <dt>Photographer</dt>
                <dd>
                  {project.photographer}. Reference imagery, not built work.
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
