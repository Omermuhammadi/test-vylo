"use client";

import { useRef, useLayoutEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutBlurb() {
  const sectionRef = useRef<HTMLElement>(null);
  const arcRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // 1. Headline words stagger in
      tl.fromTo(
        ".about-headline-word",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power2.out",
        },
        0
      );

      // 2. Blue arc draws itself via stroke-dashoffset
      if (arcRef.current) {
        const pathLength = arcRef.current.getTotalLength();
        gsap.set(arcRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });
        tl.to(
          arcRef.current,
          {
            strokeDashoffset: 0,
            duration: 1.5,
            ease: "power2.inOut",
          },
          0.2
        );
      }

      // 3. Body text fades up
      tl.fromTo(
        ".about-body",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        0.5
      );

      // 4. Links fade in last
      tl.fromTo(
        ".about-cta",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headlineWords = ["Beyond", "Limits,", "Within", "Reach"];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen px-8 md:px-14 py-24 md:py-32 overflow-hidden"
    >
      {/* MASSIVE headline — takes up left 65% */}
      <h2
        className="font-serif font-normal text-[var(--text-primary)] leading-[1.0] tracking-[-0.02em] max-w-[65vw]"
        style={{ fontSize: "clamp(2.5rem, 8vw, 8rem)" }}
      >
        {headlineWords.map((word, i) => (
          <span key={i}>
            <span className="about-headline-word inline-block">
              {word}
            </span>
            {/* Line break after "Limits," */}
            {i === 1 ? <br /> : i < headlineWords.length - 1 ? " " : ""}
          </span>
        ))}
      </h2>

      {/* Blue decorative arc — SVG */}
      <div className="absolute top-0 left-0 w-[40vw] h-full pointer-events-none">
        <svg
          viewBox="0 0 400 800"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            ref={arcRef}
            d="M -50 0 Q 350 200 100 800"
            stroke="var(--accent)"
            strokeWidth="60"
            fill="none"
            opacity="0.9"
          />
        </svg>
      </div>

      {/* Body text — right column */}
      <div className="about-body mt-16 md:mt-0 md:absolute md:right-14 md:top-1/2 md:-translate-y-1/2 max-w-[480px]">
        <p className="font-sans text-[var(--text-body)] text-base md:text-lg leading-[1.7]">
          VYLO Studio is a digital production agency that transforms small
          businesses into scalable brands. We combine sharp strategy with
          cutting-edge AI, precision analytics, and immersive web experiences —
          giving you the same digital firepower that only large corporations used
          to afford.
        </p>

        <div className="flex items-center gap-8 mt-10">
          <Link
            href="/about"
            className="about-cta font-sans font-medium text-[var(--text-primary)] text-base border-b border-[var(--text-primary)] pb-1 hover:opacity-60 transition-opacity duration-300"
            data-cursor="pointer"
          >
            About us
          </Link>

          <button
            className="about-cta flex items-center gap-3 group"
            data-cursor="pointer"
          >
            <span className="w-10 h-10 rounded-full border border-[var(--text-primary)] flex items-center justify-center group-hover:bg-[var(--text-primary)] group-hover:text-white transition-all duration-300">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 ml-0.5">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            </span>
            <span className="font-sans font-medium text-xs uppercase tracking-[0.15em] text-[var(--text-muted)]">
              PLAY REEL
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
