import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "../../../data/projects";
import { ProjectDetail } from "../../../components/ProjectDetail";

// Every project is known at build time; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.hook,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | Tasif Hossain Emon`,
      description: project.hook,
      type: "article",
      url: `/work/${project.slug}`,
      ...(project.heroImage ? { images: [project.heroImage] } : {}),
    },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
