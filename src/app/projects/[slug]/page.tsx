import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug, getNextProject } from "@/lib/projects";
import ProjectDetail from "@/components/projects/ProjectDetail";
import Footer from "@/components/layout/Footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.overview.slice(0, 160),
    openGraph: {
      title: `${project.title} — VYLO Studio Case Study`,
      description: project.tagline,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(slug);

  return (
    <>
      <ProjectDetail project={project} nextProject={nextProject} />
      <Footer />
    </>
  );
}
