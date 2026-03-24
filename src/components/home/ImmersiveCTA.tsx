"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const lines = ["Step into a new era", "and let your", "business run wild"];

export default function ImmersiveCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".immersive-line",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center bg-[var(--bg-secondary)] px-8"
    >
      <div className="text-center">
        {lines.map((line, i) => (
          <p
            key={i}
            className="immersive-line font-serif font-normal text-[var(--text-primary)] leading-[1.1]"
            style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
