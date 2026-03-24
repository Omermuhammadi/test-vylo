"use client";

import { useRef, useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSectionV2() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lastShowLogo = useRef(false);

  // Scroll-based logo show/hide
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = sectionRef.current?.offsetHeight || 0;
      const shouldShow = window.scrollY > heroHeight * 0.25;
      if (shouldShow !== lastShowLogo.current) {
        lastShowLogo.current = shouldShow;
        window.dispatchEvent(
          new CustomEvent("hero-scroll", { detail: { showLogo: shouldShow } })
        );
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP entrance animations
  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-v2-line",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.15,
        }
      );

      gsap.fromTo(
        ".hero-v2-subtitle",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.8,
        }
      );

      gsap.fromTo(
        ".hero-v2-blob",
        { scale: 0.6, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.4,
          ease: "power2.out",
          delay: 0.3,
        }
      );

      gsap.to(".hero-v2-title", {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-v2-blob", {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex flex-col overflow-hidden"
      style={{ background: "#F5F3F0" }}
    >
      {/* Flowing shape — positioned center, overlapping text */}
      <div
        className="hero-v2-blob absolute pointer-events-none z-[1]"
        style={{
          top: "8%",
          left: "20%",
          width: "55vw",
          height: "80vh",
        }}
      >
        <svg
          viewBox="0 0 600 800"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient
              id="blob-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" className="blob-stop-1" />
              <stop offset="50%" className="blob-stop-2" />
              <stop offset="100%" className="blob-stop-3" />
            </linearGradient>
          </defs>
          <path
            d="M300,50 C450,50 520,150 500,280 C480,410 420,480 380,560 C340,640 320,720 250,750 C180,780 100,720 80,600 C60,480 90,360 130,260 C170,160 200,50 300,50 Z"
            fill="url(#blob-gradient)"
            className="hero-v2-blob-path"
          />
          <path
            d="M320,80 C430,60 490,170 470,300 C450,430 400,500 360,580 C320,660 290,730 230,740 C170,750 120,680 110,570 C100,460 120,340 160,240 C200,140 250,90 320,80 Z"
            fill="url(#blob-gradient)"
            opacity="0.45"
            className="hero-v2-blob-path-2"
          />
        </svg>
      </div>

      {/* Title — uses Plus Jakarta Sans (--font-body), sized to fill width */}
      <div className="hero-v2-title relative z-10 px-5 md:px-8 lg:px-10 mt-[10vh] md:mt-[14vh]">
        <div className="overflow-hidden">
          <h1 className="hero-v2-line hero-v2-heading leading-[0.88] tracking-[-0.035em] text-[#0A0A0A]">
            <span>Vylo </span>
            <span style={{ fontStyle: "italic" }}>Studio</span>
            <sup className="hero-v2-tm">TM</sup>
          </h1>
        </div>
      </div>

      {/* Bottom subtitle */}
      <div className="hero-v2-subtitle absolute bottom-8 md:bottom-12 left-0 right-0 text-center px-6">
        <p
          className="text-[#777] max-w-lg mx-auto leading-[1.55]"
          style={{
            fontFamily: "var(--font-body), sans-serif",
            fontSize: "clamp(0.9rem, 1.15vw, 1.1rem)",
            fontWeight: 400,
          }}
        >
          An independent creative studio helping businesses
          <br className="hidden sm:block" />
          scale through digital experiences. We solve the complicated.
        </p>
      </div>
    </section>
  );
}
