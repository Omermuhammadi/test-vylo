"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const proofItems = [
  "Built for ambitious small businesses",
  "Clear strategy, not agency fluff",
  "Fast execution with measurable outcomes",
];

export default function AboutIntro() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-intro-copy",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".about-intro-proof-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-intro-proof",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--bg-primary)] px-8 pb-20 pt-8 md:px-14 md:pb-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="about-intro-copy grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-10 md:grid-cols-[1.2fr_1fr] md:pt-12">
          <p
            className="text-[var(--text-primary)]"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              fontSize: "clamp(1.2rem, 2.1vw, 1.95rem)",
              lineHeight: 1.35,
              letterSpacing: "-0.02em",
            }}
          >
            We partner with business owners who are great at what they do but
            need a stronger digital engine to attract better leads, convert more
            consistently, and scale without chaos.
          </p>

          <div className="about-intro-proof grid gap-3">
            {proofItems.map((item) => (
              <div
                key={item}
                className="about-intro-proof-item rounded-xl border border-[var(--border)] bg-white/60 px-4 py-3"
              >
                <p
                  className="text-[var(--text-body)]"
                  style={{
                    fontFamily: '"Satoshi", sans-serif',
                    fontSize: "0.96rem",
                    lineHeight: 1.45,
                  }}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
