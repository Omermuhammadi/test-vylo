"use client";

import { useLayoutEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { serviceCards } from "@/data/services";
import { openContactOverlay } from "@/lib/contactOverlay";
import { startGlobalRouteTransition } from "@/components/layout/GlobalRouteTransition";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ExtraService = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
};

const extraServices: ExtraService[] = [
  {
    slug: "ai-chatbots",
    title: "AI Chatbots & Assistants",
    kicker: "NEW",
    summary:
      "Conversational assistants that qualify leads, answer FAQs, and route prospects to the right next step 24/7.",
  },
  {
    slug: "automated-booking",
    title: "Automated Booking Systems",
    kicker: "NEW",
    summary:
      "Smart scheduling funnels that reduce no-shows, automate reminders, and keep your pipeline booked consistently.",
  },
];

const cinematicPoints = [
  {
    title: "Strategy-Led",
    body: "Every service starts from market and offer clarity so execution is aligned with outcomes.",
  },
  {
    title: "Cinematic Build Quality",
    body: "Motion, interaction, and structure are engineered to elevate trust and perceived brand value.",
  },
  {
    title: "Scale Systems",
    body: "We connect acquisition, conversion, and operations to help small teams grow without chaos.",
  },
];

export default function ServicesIndex() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-index-hero-line",
        { opacity: 0, y: 48, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.1,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".services-depth",
            start: "top top",
            end: "+=220%",
            scrub: 1.2,
            pin: true,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          ".depth-glow",
          { scale: 0.88, opacity: 0.35 },
          { scale: 1.22, opacity: 0.85, duration: 0.7, ease: "power2.inOut" },
          0
        );

        tl.fromTo(
          ".depth-card",
          { y: 120, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.11,
            duration: 0.65,
            ease: "power2.out",
          },
          0.05
        );

        tl.to(
          ".depth-card",
          {
            y: (i) => -18 * i,
            rotateX: (i) => 2.5 - i,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.inOut",
          },
          0.45
        );
      });

      mm.add("(max-width: 899px)", () => {
        gsap.fromTo(
          ".depth-card",
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".services-depth",
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.fromTo(
        ".service-grid-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openService = (href: string) => {
    startGlobalRouteTransition();
    router.push(href);
  };

  return (
    <div ref={sectionRef} className="bg-[#0A0A0B] text-white">
      <section className="relative overflow-hidden px-6 pb-24 pt-36 md:px-12 md:pb-32 md:pt-44">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-8%] top-[18%] h-52 w-52 rounded-full bg-[#3B4BF9]/30 blur-3xl md:h-72 md:w-72" />
          <div className="absolute right-[-12%] bottom-[10%] h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl md:h-80 md:w-80" />
        </div>

        <div className="relative mx-auto max-w-[1320px]">
          <p className="mb-5 text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-white/45">
            SERVICES INDEX
          </p>

          {["Growth Systems", "For Ambitious", "Small Businesses"].map((line) => (
            <p
              key={line}
              className="services-index-hero-line font-semibold leading-[0.92] tracking-[-0.04em] text-white"
              style={{
                fontFamily: '"Satoshi", sans-serif',
                fontSize: "clamp(2.5rem, 8vw, 7.8rem)",
              }}
            >
              {line}
            </p>
          ))}

          <p className="mt-8 max-w-3xl text-[clamp(1rem,1.55vw,1.25rem)] leading-[1.55] text-white/70">
            Explore our core service stack, cinematic digital execution, and modern automation systems designed to help
            small teams scale with precision.
          </p>
        </div>
      </section>

      <section className="services-depth relative min-h-screen overflow-hidden border-y border-white/10 bg-[#0E0E19] px-6 py-20 md:px-12 md:py-28">
        <div className="depth-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#3B4BF9]/30 to-cyan-400/15 blur-3xl" />

        <div className="relative mx-auto max-w-[1180px]">
          <p className="mb-10 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/50">CINEMATIC DEPTH</p>

          <div className="grid gap-4 md:grid-cols-3 md:gap-6" style={{ perspective: "1200px" }}>
            {cinematicPoints.map((point) => (
              <article
                key={point.title}
                className="depth-card rounded-2xl border border-white/20 bg-white/[0.06] p-6 backdrop-blur-md md:p-7"
              >
                <h3 className="mb-3 text-[1.3rem] font-semibold tracking-[-0.02em] text-white">{point.title}</h3>
                <p className="text-[0.98rem] leading-[1.55] text-white/75">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-grid relative bg-[#0A0A0B] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-10 flex items-end justify-between gap-8">
            <div>
              <p className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/45">ALL SERVICES</p>
              <h2
                className="font-semibold leading-[0.98] tracking-[-0.03em]"
                style={{
                  fontFamily: '"Satoshi", sans-serif',
                  fontSize: "clamp(2rem, 4.8vw, 4rem)",
                }}
              >
                Choose Your Growth Track
              </h2>
            </div>
            <Link href="/projects" className="hidden text-sm uppercase tracking-[0.14em] text-white/65 transition-colors hover:text-white md:block">
              View Case Studies
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => openService(service.href)}
                className="service-grid-card group rounded-2xl border border-white/15 bg-white/[0.04] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.08]"
                data-cursor="pointer"
              >
                <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/45">Core Service</p>
                <h3 className="mb-3 text-[1.38rem] font-semibold leading-[1.1] tracking-[-0.02em] text-white">{service.title.replace("\n", " ")}</h3>
                <p className="line-clamp-4 text-[0.96rem] leading-[1.55] text-white/72">{service.description}</p>
                <p className="mt-6 text-[0.74rem] uppercase tracking-[0.14em] text-cyan-200/90">Explore Service</p>
              </button>
            ))}

            {extraServices.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => openContactOverlay("general")}
                className="service-grid-card group rounded-2xl border border-cyan-300/35 bg-gradient-to-br from-[#133455]/30 to-[#1A1A2E] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/65"
                data-cursor="pointer"
              >
                <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cyan-200/80">{service.kicker}</p>
                <h3 className="mb-3 text-[1.38rem] font-semibold leading-[1.1] tracking-[-0.02em] text-white">{service.title}</h3>
                <p className="text-[0.96rem] leading-[1.55] text-white/78">{service.summary}</p>
                <p className="mt-6 text-[0.74rem] uppercase tracking-[0.14em] text-cyan-100">Request Setup</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
