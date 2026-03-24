"use client";

import { useRef, useLayoutEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TeamMember {
  number: string;
  name: string;
  role: string;
  bio: string;
}

const team: TeamMember[] = [
  {
    number: "001",
    name: "Founder & Creative Director",
    role: "Creative Direction",
    bio: "Obsessed with the intersection of design and data. Every pixel has a purpose, every campaign has a metric.",
  },
  {
    number: "002",
    name: "Head of AI & Analytics",
    role: "AI & Data",
    bio: "Turning raw data into growth roadmaps. If it can be measured, it can be scaled.",
  },
  {
    number: "003",
    name: "Lead Developer",
    role: "Engineering",
    bio: "Building the web experiences that make small businesses look like industry leaders.",
  },
  {
    number: "004",
    name: "Marketing Strategist",
    role: "Marketing",
    bio: "From paid ads to organic growth, every channel is an opportunity to connect.",
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".team-intro",
        { opacity: 0, y: 30 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-8 md:px-14 py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto">
        {/* Intro */}
        <p className="team-intro text-[var(--text-body)] text-lg md:text-xl leading-[1.7] max-w-[700px] mb-16">
          A lean, focused team of strategists, engineers, and creatives who bring
          enterprise-grade digital solutions to businesses that need them most.
        </p>

        {/* Card carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[var(--bg-card)] rounded-xl p-8 md:p-12 shadow-sm"
            >
              <span className="text-[var(--text-muted)] text-sm font-medium">
                [{team[active].number}]
              </span>
              <h3
                className="font-serif font-normal text-[var(--text-primary)] mt-3 mb-1"
                style={{ fontSize: "clamp(1.2rem, 2vw, 1.5rem)" }}
              >
                {team[active].name}
              </h3>
              <p className="text-[0.85rem] text-[var(--text-muted)] mb-6">
                {team[active].role}
              </p>
              <p className="text-[var(--text-body)] text-base leading-[1.7] max-w-[500px]">
                {team[active].bio}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots + swipe indicator */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {team.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === active
                      ? "bg-[var(--accent)] w-6"
                      : "bg-[var(--text-muted)]/30"
                  }`}
                  data-cursor="pointer"
                />
              ))}
            </div>
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--text-muted)] font-medium">
              CLICK TO CHANGE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
