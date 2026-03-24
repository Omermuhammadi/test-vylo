"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Marquee from "@/components/layout/Marquee";
import { openContactOverlay } from "@/lib/contactOverlay";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ContactCTAProps {
  showMarquee?: boolean;
}

export default function ContactCTA({ showMarquee = true }: ContactCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-headline",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".contact-cta",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--bg-primary)]">
      {/* CTA content */}
      <div className="py-24 md:py-32 px-8 md:px-14 text-center">
        <p className="contact-headline font-serif text-[1.5rem] text-[var(--text-body)] mb-6">
          Is Your Business Ready to Scale?
        </p>
        <button
          type="button"
          onClick={() => openContactOverlay("general")}
          className="contact-cta inline-block font-serif text-[var(--text-primary)] leading-[1.05] hover:opacity-60 transition-opacity duration-500"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
          data-cursor="pointer"
        >
          Let&apos;s work together!
        </button>
      </div>

      {/* Marquee */}
      {showMarquee && (
        <div className="border-t border-[var(--border)] py-5">
          <Marquee
            text="CONTINUE TO SCROLL"
            separator=" • "
            speed={25}
            textClassName="text-[var(--text-muted)]"
            className="opacity-30"
          />
        </div>
      )}
    </section>
  );
}
