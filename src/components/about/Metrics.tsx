"use client";

import { useRef, useLayoutEffect, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Metric {
  value: string;
  suffix: string;
  label: string;
  target: number;
}

const metrics: Metric[] = [
  { value: "84", suffix: "%", label: "Clients stay 6+ months", target: 84 },
  { value: "32", suffix: "%", label: "Avg qualified lead growth", target: 32 },
  { value: "27", suffix: "%", label: "Avg conversion lift after redesign", target: 27 },
  { value: "18", suffix: "%", label: "Typical CAC improvement", target: 18 },
];

function AnimatedCounter({
  target,
  suffix,
  triggered,
}: {
  target: number;
  suffix: string;
  triggered: boolean;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<{ obj: { val: number } }>({ obj: { val: 0 } });

  useEffect(() => {
    if (!triggered) return;

    const obj = ref.current.obj;
    obj.val = 0;

    gsap.to(obj, {
      val: target,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        setCount(Math.round(obj.val));
      },
    });
  }, [triggered, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Headline
      gsap.fromTo(
        ".metrics-headline",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Trigger counter animation
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        onEnter: () => setTriggered(true),
      });

      // Card stagger
      gsap.fromTo(
        ".metric-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".metrics-grid",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-8 md:px-14 py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto">
        <div className="metrics-headline mb-14">
          <p className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            RESULTS SNAPSHOT
          </p>
          <h2
            className="text-[var(--text-primary)]"
            style={{
              fontFamily: '"Satoshi", sans-serif',
              fontSize: "clamp(1.9rem, 3.2vw, 3.1rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Grounded outcomes from small-business growth engagements.
          </h2>
        </div>

        <div className="metrics-grid grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric-card">
              <p
                className="font-serif font-normal text-[var(--text-primary)] leading-none"
                style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
              >
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  triggered={triggered}
                />
              </p>
              <p className="text-[0.8rem] text-[var(--text-muted)] mt-3 font-medium">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
