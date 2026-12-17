"use client";

import LineSidebar from "@/components/LineSidebar";

const items = ["Works", "Studio", "Process", "Contact"];

export default function Header({ activeIndex = 0, onNavigate }) {
  return (
    <header className="side-rail">
      <a className="side-mark" href="#top" aria-label="Studio Halden, back to top">
        <span className="side-mark-name">Halden</span>
        <span className="side-mark-sub">Architecture · Oslo</span>
      </a>

      <LineSidebar
        items={items}
        activeIndex={activeIndex}
        onItemClick={(index) => onNavigate?.(index)}
        accentColor="var(--ink)"
        textColor="var(--muted)"
        markerColor="var(--line)"
        showIndex
        showMarker
        proximityRadius={80}
        maxShift={5}
        falloff="smooth"
        markerLength={16}
        markerGap={6}
        tickScale={0.5}
        scaleTick
        itemGap={18}
        fontSize={0.72}
        smoothing={120}
        className="side-nav"
      />

      <div className="side-rail-foot">
        <p className="side-coords">Oslo · 59°54′N 10°45′E</p>
      </div>
    </header>
  );
}
