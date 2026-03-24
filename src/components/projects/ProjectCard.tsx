"use client";

import Link from "next/link";
import Image from "next/image";

export interface Project {
  slug: string;
  title: string;
  tags: string;
  gradient: string; // CSS gradient for placeholder thumbnail
  thumbnailImage: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block"
      data-cursor="pointer"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-[var(--bg-dark)]">
        <Image
          src={project.thumbnailImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />

        {/* Fallback tint keeps brand tone consistent over mixed imagery */}
        <div className="absolute inset-0" style={{ background: project.gradient, mixBlendMode: "multiply", opacity: 0.35 }} />

        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.03] transition-colors duration-500" />

      </div>

      {/* Tags */}
      <p className="mt-4 text-[0.75rem] text-[var(--text-muted)] font-normal">
        {project.tags}
      </p>

      {/* Title */}
      <h3
        className="mt-1.5 font-serif font-normal text-[var(--text-primary)] group-hover:opacity-70 transition-opacity duration-300"
        style={{ fontSize: "clamp(1.2rem, 2vw, 1.8rem)" }}
      >
        {project.title}
      </h3>
    </Link>
  );
}
