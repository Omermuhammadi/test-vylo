"use client";

import { useRef, useLayoutEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectData } from "@/lib/projects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectDetailProps {
  project: ProjectData;
  nextProject: ProjectData;
}

export default function ProjectDetail({
  project,
  nextProject,
}: ProjectDetailProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Hero image reveal
      gsap.fromTo(
        ".detail-hero",
        { opacity: 0, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out", delay: 0.2 }
      );

      // Title + tags entrance
      gsap.fromTo(
        ".detail-title",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.4 }
      );

      // Content sections stagger
      gsap.fromTo(
        ".detail-section",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".detail-content",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Gallery images parallax
      const galleryItems = sectionRef.current?.querySelectorAll(".detail-gallery-item");
      galleryItems?.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 60 },
          {
            y: -20,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      {/* Hero */}
      <div className="detail-hero pt-24 px-6 md:px-10 lg:px-14">
        <div
          className="rounded-2xl overflow-hidden relative"
          style={{
            background: project.gradient,
            height: "clamp(35vh, 50vh, 55vh)",
          }}
        >
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0" style={{ background: project.gradient, mixBlendMode: "multiply", opacity: 0.28 }} />
        </div>
      </div>

      {/* Title + Tags */}
      <div className="detail-title px-8 md:px-14 pt-10 pb-16 max-w-[1200px] mx-auto">
        <p className="text-[0.8rem] text-[var(--text-muted)] mb-3">
          {project.tags.join(" \u2022 ")}
        </p>
        <h1
          className="font-serif font-normal text-[var(--text-primary)] leading-[1.1]"
          style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
        >
          {project.title}
        </h1>
        <p className="text-lg text-[var(--text-body)] mt-4 max-w-[600px]">
          {project.tagline}
        </p>
      </div>

      {/* Content */}
      <div className="detail-content px-8 md:px-14 pb-24 max-w-[1200px] mx-auto">
        {/* Overview */}
        <div className="detail-section mb-20">
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--text-muted)] font-medium mb-4">
            Overview
          </p>
          <p className="text-lg text-[var(--text-body)] leading-[1.7] max-w-[700px]">
            {project.overview}
          </p>
        </div>

        {/* Challenge + Approach — 2 columns */}
        <div className="detail-section grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-20">
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--text-muted)] font-medium mb-4">
              The Challenge
            </p>
            <p className="text-base text-[var(--text-body)] leading-[1.7]">
              {project.challenge}
            </p>
          </div>
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--text-muted)] font-medium mb-4">
              Our Approach
            </p>
            <p className="text-base text-[var(--text-body)] leading-[1.7]">
              {project.approach}
            </p>
          </div>
        </div>

        {/* Gallery — 3 project images with parallax */}
        <div className="detail-section mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.galleryImages.map((image, i) => (
              <div
                key={i}
                className="detail-gallery-item rounded-xl overflow-hidden aspect-[4/3]"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={image}
                    alt={`${project.title} gallery ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0" style={{ background: project.gradient, mixBlendMode: "multiply", opacity: 0.16 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="detail-section">
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--text-muted)] font-medium mb-4">
            Results
          </p>
          <p className="text-lg text-[var(--text-body)] leading-[1.7] max-w-[700px]">
            {project.results}
          </p>
        </div>
      </div>

      {/* Next Project Navigation */}
      <div className="border-t border-[var(--border)]">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group block px-8 md:px-14 py-16 md:py-24 hover:bg-[var(--bg-secondary)] transition-colors duration-500"
          data-cursor="pointer"
        >
          <div className="max-w-[1200px] mx-auto flex items-center justify-between">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--text-muted)] font-medium mb-3">
                Next Project
              </p>
              <h2
                className="font-serif font-normal text-[var(--text-primary)] leading-[1.1] group-hover:opacity-70 transition-opacity duration-300"
                style={{ fontSize: "clamp(1.5rem, 4vw, 3.5rem)" }}
              >
                {nextProject.title}
              </h2>
            </div>
            <span className="text-[var(--text-muted)] text-2xl group-hover:translate-x-2 transition-transform duration-300">
              &rarr;
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
