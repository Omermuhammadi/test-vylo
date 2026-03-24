"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Headline word stagger
      gsap.fromTo(
        ".phil-word",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Blue accent line draws in
      gsap.fromTo(
        ".phil-accent",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Body paragraphs fade up
      gsap.fromTo(
        ".phil-body",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".phil-body-wrap",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headlineWords = "Connecting Vision to Measurable Growth".split(" ");

  return (
    <section
      ref={sectionRef}
      className="px-8 md:px-14 py-24 md:py-40 bg-[var(--bg-primary)]"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Asymmetric layout: headline left, body right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Headline */}
          <div>
            <h2
              className="font-serif font-normal text-[var(--text-primary)] leading-[1.1] tracking-[-0.01em]"
              style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            >
              {headlineWords.map((word, i) => (
                <span key={i} className="phil-word inline-block">
                  {word}
                  {i < headlineWords.length - 1 && (
                    <span className="inline-block">&nbsp;</span>
                  )}
                </span>
              ))}
            </h2>

            {/* Blue accent line */}
            <div
              className="phil-accent mt-8 h-[2px] w-24 bg-[var(--accent)] origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          {/* Right: Body paragraphs */}
          <div className="phil-body-wrap flex flex-col gap-6 md:pt-4">
            <p className="phil-body text-[1.05rem] text-[var(--text-body)] leading-[1.7] max-w-[600px]">
              At VYLO, we don&apos;t chase trends for vanity metrics. We believe
              every small business carries a vision worth amplifying — and our
              job is to build the digital infrastructure that turns that vision
              into revenue, reach, and reputation.
            </p>
            <p className="phil-body text-[1.05rem] text-[var(--text-body)] leading-[1.7] max-w-[600px]">
              From your first Google ranking to your thousandth customer, we
              architect every touchpoint to compound. Strategy without execution
              is a dream. Execution without strategy is chaos. We deliver both.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
