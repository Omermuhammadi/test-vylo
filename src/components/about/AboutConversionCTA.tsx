"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { openContactOverlay } from "@/lib/contactOverlay";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutConversionCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-cta-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--bg-dark)] px-8 py-20 text-white md:px-14 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <p className="about-cta-item mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-white/45">
          READY TO GROW
        </p>
        <h2
          className="about-cta-item max-w-4xl"
          style={{
            fontFamily: '"Satoshi", sans-serif',
            fontSize: "clamp(2rem, 4.5vw, 4.6rem)",
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
          }}
        >
          Let&apos;s build a digital system that brings you consistent, qualified opportunities.
        </h2>

        <div className="about-cta-item mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openContactOverlay("book-call")}
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--bg-dark)] transition-opacity duration-300 hover:opacity-80"
            data-cursor="pointer"
          >
            Book a Call
          </button>
          <button
            type="button"
            onClick={() => openContactOverlay("general")}
            className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
            data-cursor="pointer"
          >
            Contact Us
          </button>
        </div>

        <div className="about-cta-item mt-8 flex flex-wrap gap-5 text-[0.84rem] uppercase tracking-[0.14em] text-white/45">
          <Link href="/services/branding" className="hover:text-white transition-colors duration-300" data-cursor="pointer">
            Branding
          </Link>
          <Link href="/services/web-design" className="hover:text-white transition-colors duration-300" data-cursor="pointer">
            Web Design
          </Link>
          <Link href="/services/marketing" className="hover:text-white transition-colors duration-300" data-cursor="pointer">
            Marketing
          </Link>
          <Link href="/projects" className="hover:text-white transition-colors duration-300" data-cursor="pointer">
            Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
}
