"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    number: "01",
    title: "Audit & Direction",
    text: "We review your current funnel, offer, and market position, then define a practical roadmap tied to business goals.",
  },
  {
    number: "02",
    title: "Build & Ship",
    text: "We design and launch the assets you need first, from conversion pages to campaign systems and tracking foundations.",
  },
  {
    number: "03",
    title: "Launch & Learn",
    text: "We monitor performance closely, identify friction points, and refine messaging, offers, and user journeys quickly.",
  },
  {
    number: "04",
    title: "Scale What Works",
    text: "Once reliable wins are clear, we increase channel investment and automate repeatable processes for sustainable growth.",
  },
];

export default function AboutProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-process-header",
        { opacity: 0, y: 24 },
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
        ".about-process-card",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-process-grid",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--bg-primary)] px-8 py-24 md:px-14 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <header className="about-process-header mb-12 md:mb-14">
          <p className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            HOW WE WORK
          </p>
          <h2
            className="text-[var(--text-primary)]"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              fontSize: "clamp(2rem, 3.4vw, 3.5rem)",
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            A practical process built for small teams that need momentum.
          </h2>
        </header>

        <div className="about-process-grid grid grid-cols-1 gap-4 md:grid-cols-2">
          {steps.map((step) => (
            <article
              key={step.number}
              className="about-process-card rounded-2xl border border-[var(--border)] bg-white/70 p-6 md:p-7"
            >
              <p className="mb-3 text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                {step.number}
              </p>
              <h3
                className="mb-3 text-[var(--text-primary)]"
                style={{
                  fontFamily: '"Satoshi", sans-serif',
                  fontSize: "clamp(1.2rem, 2.2vw, 1.75rem)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                {step.title}
              </h3>
              <p className="text-[0.98rem] leading-[1.6] text-[var(--text-body)]">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
