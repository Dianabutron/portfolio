import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { allProjectsOrdered } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Product case studies: independent exercises, real client work and product discovery.",
};

export default function ProjectsPage() {
  const projects = allProjectsOrdered();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="titulo-brillo text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
      <p className="mt-4 max-w-2xl text-muted">
        {projects.length} case studies, all my own work: real client projects, product discovery and independent
        product exercises built with public and synthetic data.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
