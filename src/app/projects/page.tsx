import type { Metadata } from "next";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ContactCTA from "@/components/home/ContactCTA";
import Footer from "@/components/layout/Footer";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Work — Projects & Case Studies",
  description:
    "Explore how VYLO Studio has helped businesses scale through digital marketing, AI automation, web design, and data-driven strategies.",
  openGraph: {
    title: "VYLO Studio — Projects & Case Studies",
    description:
      "Real results for real businesses. See our work in action.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 px-8 md:px-14">
        <div className="flex items-end justify-between max-w-[1400px] mx-auto">
          <h1
            className="font-serif font-normal text-[var(--text-primary)] leading-[0.95] uppercase"
            style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
          >
            PROJECTS
          </h1>
          <span
            className="font-serif font-normal text-[var(--text-muted)] leading-none mb-2"
            style={{ fontSize: "clamp(1.5rem, 3vw, 3rem)" }}
          >
            {projects.length}
          </span>
        </div>
      </section>

      {/* Grid */}
      <section className="px-8 md:px-14 pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto">
          <ProjectGrid />
        </div>
      </section>

      <ContactCTA showMarquee={false} />
      <Footer />
    </>
  );
}
