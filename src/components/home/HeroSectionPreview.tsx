"use client";

import { useEffect, useRef } from "react";
import OrganicShapeLayer from "@/components/home/OrganicShapeLayer";

export default function HeroSectionPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const heroEl = sectionRef.current;
    if (!heroEl) return;

    const dispatchLogoState = (showLogo: boolean) => {
      window.dispatchEvent(
        new CustomEvent("hero-scroll", { detail: { showLogo } })
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        dispatchLogoState(!entry.isIntersecting);
      },
      {
        threshold: 0.02,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    observer.observe(heroEl);
    dispatchLogoState(false);

    return () => {
      observer.disconnect();
      dispatchLogoState(true);
    };
  }, []);

  return (
    <section ref={sectionRef} className="vylo-hero-preview">
      <div className="vylo-hero-headline-wrap">
        <h1 className="vylo-hero-headline" aria-label="Vylo Studio">
          <span className="vylo-word vylo-word-1">Vylo</span>
          <span className="vylo-word vylo-word-2">Studio</span>
          <sup className="vylo-tm vylo-word vylo-word-3">TM</sup>
        </h1>
      </div>

      <OrganicShapeLayer />

      <div className="vylo-hero-subtitle-wrap">
        <p className="vylo-hero-subtitle">
          A digital growth agency helping small businesses scale. We solve the
          complicated.
        </p>
      </div>
    </section>
  );
}
