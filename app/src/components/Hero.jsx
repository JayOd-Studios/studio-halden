"use client";

import Image from "next/image";
import { useRef } from "react";
import MaskedHeading from "@/components/MaskedHeading";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";

import { gsap, useGSAP } from "../gsap.js";
import { heroCaption, heroImage, heroReferenceCoord } from "../content.js";

export default function Hero() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(
          ".hero-plate",
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 1.8 },
          0
        )
          .fromTo(
            ".hero-img",
            { scale: 1.06 },
            { scale: 1, duration: 1.8 },
            0
          )
          .fromTo(
            ".scroll-cue-line",
            { scaleY: 0 },
            { scaleY: 1, duration: 1.1 },
            0.4
          );

        gsap.fromTo(
          ".hero-parallax",
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-art",
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-plate", { clipPath: "none" });
        gsap.set(".hero-img", { scale: 1 });
        gsap.set(".scroll-cue-line", { scaleY: 1 });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section className="hero" id="top" aria-labelledby="heroTitle" ref={ref}>
      <div className="hero-top">
        <p className="hero-est">
          <DiaTextReveal
            text="Est. 2014, Oslo, Norway"
            colors={["#b9ad97", "#8a7a62", "#d8cfbe"]}
            textColor="var(--muted)"
            duration={1.4}
            startOnView={false}
            className="dia-est"
          />
        </p>

        <MaskedHeading
          tag="h1"
          id="heroTitle"
          aria-label="Buildings that hold their silence."
          text="Buildings that hold their silence."
          src={heroImage.src}
          mediaType="image"
          fillScale={1.22}
          parallax={16}
          drift={8}
          brightness={0.72}
          saturation={0.72}
          tint="#8a7a62"
          outline
          outlineColor="var(--ink)"
          outlineWidth={0.7}
          reveal="rise"
          duration={1.1}
          stagger={0.16}
          trigger="mount"
          align="left"
          weight={400}
          tracking={-0.03}
          lineHeight={1.02}
          textScale={0.115}
          className="hero-headline"
        />
      </div>

      <div className="hero-intro">
        <p className="lede">
          <DiaTextReveal
            text="We design houses, churches and small public buildings in wood, stone and light. Seven people, one studio, and a preference for doing less — carefully."
            colors={["#b9ad97", "#8a7a62", "#d8cfbe"]}
            textColor="var(--ink-soft)"
            duration={1.8}
            delay={0.2}
            startOnView={false}
            className="dia-lede"
          />
        </p>

        <a
          className="scroll-cue"
          href="#work"
          aria-label="Go to the selected works index"
        >
          <span className="scroll-cue-line" aria-hidden="true" />
          <SplittingText
            text="Index"
            type="chars"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            stagger={0.04}
            delay={700}
            className="scroll-cue-label"
          />
        </a>
      </div>

      <figure className="hero-art">
        <div className="hero-plate">
          <div className="hero-parallax">
            <div className="hero-img">
              <Image
                src={heroImage}
                alt="A modern church with pale angular walls and a tall slender spire against a blue sky."
                width={1600}
                height={1000}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
        <figcaption className="hero-caption">
          <span>{heroCaption}</span>
          <span className="hero-coords">
            Reference coordinate {heroReferenceCoord}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
