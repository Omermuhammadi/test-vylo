"use client";

import { useRef, useLayoutEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CardBack from "./CardBack";
import CardFront, { type ExpertiseCategory } from "./CardFront";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const expertiseData: ExpertiseCategory[] = [
  {
    letter: "S",
    title: "Strategy",
    items: [
      "Growth Strategy",
      "Market Research",
      "Brand Positioning",
      "Competitive Analysis",
      "Journey Mapping",
    ],
  },
  {
    letter: "D",
    title: "Digital",
    items: [
      "Paid Advertising",
      "SEO & Content",
      "Social Media",
      "Email Automation",
      "Local Search",
    ],
  },
  {
    letter: "T",
    title: "Technology",
    items: [
      "Web Design & Dev",
      "AI Automation",
      "Ecommerce",
      "CRM Integration",
      "Analytics Dashboards",
    ],
  },
  {
    letter: "A",
    title: "AI Solutions",
    items: [
      "AI Chatbots",
      "Predictive Analytics",
      "Content Pipelines",
      "Process Automation",
      "Data Insights",
    ],
  },
];

// Initial fan rotations for each card
const fanRotations = [-8, -3, 3, 8];
const fanTranslateX = [-20, -6, 6, 20];

export default function ExpertiseCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardWrappersRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnersRef = useRef<(HTMLDivElement | null)[]>([]);

  const setCardWrapperRef = useCallback(
    (el: HTMLDivElement | null, i: number) => {
      cardWrappersRef.current[i] = el;
    },
    []
  );

  const setCardInnerRef = useCallback(
    (el: HTMLDivElement | null, i: number) => {
      cardInnersRef.current[i] = el;
    },
    []
  );

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const wrappers = cardWrappersRef.current.filter(Boolean) as HTMLDivElement[];
    const inners = cardInnersRef.current.filter(Boolean) as HTMLDivElement[];

    if (wrappers.length === 0 || inners.length === 0) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        wrappers.forEach((wrapper, i) => {
          gsap.set(wrapper, {
            rotateZ: fanRotations[i],
            x: fanTranslateX[i],
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=280%",
            scrub: 1.5,
            pin: true,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          ".expertise-title",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.15, ease: "power2.out" },
          0
        );

        wrappers.forEach((wrapper, i) => {
          tl.to(
            wrapper,
            {
              rotateZ: 0,
              x: 0,
              duration: 0.2,
              ease: "power2.inOut",
            },
            0.25 + i * 0.03
          );
        });

        inners.forEach((inner, i) => {
          tl.to(
            inner,
            {
              rotateY: 180,
              duration: 0.3,
              ease: "power2.inOut",
            },
            0.5 + i * 0.1
          );
        });

        // Hold the completed state briefly so all 4 cards are visible before footer reveal starts.
        tl.to({}, { duration: 0.24 });
      });

      mm.add("(max-width: 767px)", () => {
        wrappers.forEach((wrapper) => {
          gsap.set(wrapper, { rotateZ: 0, x: 0 });
        });

        inners.forEach((inner) => {
          gsap.set(inner, { rotateY: 180 });
        });

        gsap.fromTo(
          ".expertise-card",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#3B4BF9] min-h-screen overflow-visible md:overflow-hidden"
    >
      {/* Decorative ribbon SVG */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 1300 -50 C 900 100 1100 400 700 500 C 300 600 500 800 200 950"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="100"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 1350 -30 C 950 120 1150 420 750 520 C 350 620 550 820 250 970"
          stroke="rgba(232,230,237,0.1)"
          strokeWidth="80"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 min-h-screen md:h-screen flex flex-col items-center justify-center px-4 py-16 md:py-0">
        {/* Section Header */}
        <div className="expertise-title text-center mb-10 md:mb-14">
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-white/50 font-medium mb-3">
            Area of Expertise
          </p>
          <h2
            className="font-serif font-normal text-white leading-[1.1]"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            What We Bring to the Table
          </h2>
        </div>

        {/* Cards Container */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:flex md:flex-nowrap md:justify-center md:gap-5 lg:gap-7">
          {expertiseData.map((category, i) => (
            <div
              key={category.letter}
              ref={(el) => setCardWrapperRef(el, i)}
              className="expertise-card w-[43vw] h-[64vw] max-w-[190px] max-h-[285px] sm:w-[42vw] sm:h-[62vw] md:w-[220px] md:h-[330px] md:max-w-none md:max-h-none lg:w-[250px] lg:h-[370px] xl:w-[280px] xl:h-[420px]"
              style={{ perspective: "1200px" }}
            >
              <div
                ref={(el) => setCardInnerRef(el, i)}
                className="relative w-full h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* BACK FACE (visible initially) */}
                <div
                  className="absolute inset-0"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <CardBack />
                </div>

                {/* FRONT FACE (hidden initially, shown after flip) */}
                <div
                  className="absolute inset-0"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <CardFront {...category} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
