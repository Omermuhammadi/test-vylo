"use client";

import { useRef, useLayoutEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/projects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Show first 4 on home, rest on projects page
const featuredProjects = projects.slice(0, 4);

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Eyebrow + subtitle entrance
      gsap.fromTo(
        ".fw-header",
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

      // Card stagger entrance
      gsap.fromTo(
        ".fw-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".fw-grid",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // "See all projects" link
      gsap.fromTo(
        ".fw-cta",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".fw-cta",
            start: "top 90%",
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
      className="px-8 md:px-14 py-24 md:py-32 bg-[var(--bg-primary)]"
    >
      {/* Header */}
      <div className="fw-header mb-12 md:mb-16">
        <h2
          className="text-[var(--text-primary)] font-bold mb-3"
          style={{
            fontFamily: '"Satoshi", sans-serif',
            fontSize: "clamp(1.9rem, 4.3vw, 3.8rem)",
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
          }}
        >
          Featured Work
        </h2>
        <p className="text-base text-[var(--text-body)] max-w-[500px]">
          A selection of projects where strategy met execution, and businesses
          found their next level.
        </p>
      </div>

      {/* 2-col grid */}
      <div className="fw-grid grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {featuredProjects.map((project) => (
          <div key={project.slug} className="fw-card">
            <ProjectCard
              project={{
                slug: project.slug,
                title: project.title,
                tags: project.tags.join(" \u2022 "),
                gradient: project.gradient,
                thumbnailImage: project.thumbnailImage,
              }}
            />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="fw-cta mt-16 md:mt-20">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-medium text-[var(--text-primary)] hover:opacity-60 transition-opacity duration-300"
          data-cursor="pointer"
        >
          <span className="border-b border-[var(--text-primary)] pb-0.5">
            See all projects
          </span>
          <span className="group-hover:translate-x-1 transition-transform duration-300">
            &rarr;
          </span>
        </Link>
      </div>
    </section>
  );
}
