"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import Link from "next/link";
import { openContactOverlay } from "@/lib/contactOverlay";

const lines = ["SMALL BUSINESSES", "DESERVE", "BIG-GAME", "DIGITAL GROWTH"];

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-line",
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.15,
        }
      );

      gsap.fromTo(
        ".about-hero-subcopy, .about-hero-cta, .about-hero-proof",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.55,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[var(--bg-primary)] px-8 pb-16 pt-36 md:px-14 md:pb-20 md:pt-40"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-3xl" />
        <div className="absolute -left-20 bottom-12 h-72 w-72 rounded-full bg-[#1A1A2E]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-[1280px]">
        <p className="mb-5 text-[0.76rem] font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">
          ABOUT VYLO STUDIO
        </p>

        <div className="mb-6">
          {lines.map((line) => (
            <p
              key={line}
              className="about-hero-line text-[var(--text-primary)]"
              style={{
                fontFamily: '"Satoshi", sans-serif',
                fontWeight: 800,
                fontSize: "clamp(1.95rem, 7.2vw, 6.6rem)",
                lineHeight: 0.9,
                letterSpacing: "-0.045em",
              }}
            >
              {line}
            </p>
          ))}
        </div>

        <p
          className="about-hero-subcopy max-w-3xl text-[var(--text-body)]"
          style={{
            fontFamily: '"Satoshi", sans-serif',
            fontSize: "clamp(1rem, 1.7vw, 1.3rem)",
            lineHeight: 1.5,
            letterSpacing: "-0.012em",
          }}
        >
          We help small businesses build stronger digital positioning, better
          conversion journeys, and marketing systems that turn attention into
          qualified leads.
        </p>

        <div className="about-hero-cta mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => openContactOverlay("book-call")}
            className="inline-flex items-center rounded-full bg-[#1A1A2E] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#303049]"
            data-cursor="pointer"
          >
            Book a Call
          </button>
          <button
            type="button"
            onClick={() => openContactOverlay("general")}
            className="inline-flex items-center rounded-full border border-[var(--text-primary)]/25 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--text-primary)] hover:bg-white/70"
            data-cursor="pointer"
          >
            Contact Us
          </button>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-full border border-transparent px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--text-primary)]"
            data-cursor="pointer"
          >
            See Our Work
          </Link>
        </div>

        <div className="about-hero-proof mt-8 flex flex-wrap gap-2.5">
          {[
            "Small-business growth systems",
            "Performance-first execution",
            "Clear reporting and accountability",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--border)] bg-white/60 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
