"use client";

import { useRef, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HeartPulse,
  Utensils,
  ShoppingBag,
  GraduationCap,
  Dumbbell,
  Wrench,
  Sparkles,
  Building,
  Briefcase,
  Palette,
  Leaf,
  Globe,
  Home,
  Cpu,
  Hammer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Industry {
  name: string;
  subtitle: string;
  Icon: LucideIcon;
  span: string;
}

const industries: Industry[] = [
  {
    name: "Healthcare",
    subtitle: "Clinics, dental practices & wellness centers",
    Icon: HeartPulse,
    span: "col-span-1",
  },
  {
    name: "Food & Beverage",
    subtitle: "Restaurants, cafés, bakeries & catering",
    Icon: Utensils,
    span: "col-span-1 row-span-2",
  },
  {
    name: "Retail",
    subtitle: "Shops, boutiques & specialty stores",
    Icon: ShoppingBag,
    span: "col-span-1",
  },
  {
    name: "Education",
    subtitle: "Tutors, coaching centers & online courses",
    Icon: GraduationCap,
    span: "col-span-2",
  },
  {
    name: "Fitness & Wellness",
    subtitle: "Gyms, yoga studios & personal trainers",
    Icon: Dumbbell,
    span: "col-span-1",
  },
  {
    name: "Automotive",
    subtitle: "Repair shops, detailing & dealerships",
    Icon: Wrench,
    span: "col-span-1",
  },
  {
    name: "Beauty & Salons",
    subtitle: "Hair salons, spas & beauty parlors",
    Icon: Sparkles,
    span: "col-span-1",
  },
  {
    name: "Real Estate",
    subtitle: "Agents, property managers & developers",
    Icon: Building,
    span: "col-span-1",
  },
  {
    name: "Professional Services",
    subtitle: "Accountants, lawyers & consultants",
    Icon: Briefcase,
    span: "col-span-2",
  },
  {
    name: "Arts & Design",
    subtitle: "Artists, photographers & creative studios",
    Icon: Palette,
    span: "col-span-1 row-span-2",
  },
  {
    name: "Agriculture",
    subtitle: "Farms, nurseries & agricultural suppliers",
    Icon: Leaf,
    span: "col-span-1",
  },
  {
    name: "Ecommerce",
    subtitle: "Online stores, D2C brands & marketplaces",
    Icon: Globe,
    span: "col-span-1",
  },
  {
    name: "Home Services",
    subtitle: "Electricians, plumbers & cleaning services",
    Icon: Home,
    span: "col-span-1",
  },
  {
    name: "Technology",
    subtitle: "AI startups, SaaS companies & IT services",
    Icon: Cpu,
    span: "col-span-2",
  },
  {
    name: "Trades & Crafts",
    subtitle: "Mechanics, carpenters & skilled tradespeople",
    Icon: Hammer,
    span: "col-span-1",
  },
];

export default function Industries() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".industries-grid", {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32 md:py-40 px-8 md:px-14 bg-[var(--bg-secondary)]"
    >
      {/* Header */}
      <div className="max-w-[1400px] mx-auto mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-2 h-2 rounded-full bg-[var(--text-primary)]" />
          <span className="font-sans font-bold text-[0.75rem] uppercase tracking-[0.2em] text-[var(--text-primary)]">
            INDUSTRIES WE EMPOWER
          </span>
        </div>
        <p className="text-[1.1rem] text-[var(--text-body)] max-w-[500px]">
          We can&apos;t wait to show you what we can do for your business.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="industries-grid max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 auto-rows-[140px] md:auto-rows-[160px]">
        {industries.map((industry, i) => {
          const isTall = industry.span.includes("row-span-2");
          const isWide = industry.span.includes("col-span-2");

          return (
            <motion.div
              key={industry.name}
              className={`industry-tile ${industry.span}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.04,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <div
                className={`flex h-full ${isWide ? "flex-row items-center gap-6" : "flex-col justify-between"}`}
              >
                <div>
                  <industry.Icon
                    className={`${isTall ? "w-10 h-10" : "w-7 h-7"} text-[var(--text-muted)] mb-4`}
                    strokeWidth={1.5}
                  />
                  <h3 className="font-sans font-semibold text-[0.95rem] md:text-base text-[var(--text-primary)] leading-tight">
                    {industry.name}
                  </h3>
                </div>
                <p className="font-sans text-[0.75rem] md:text-[0.8rem] text-[var(--text-muted)] leading-relaxed mt-2">
                  {industry.subtitle}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
