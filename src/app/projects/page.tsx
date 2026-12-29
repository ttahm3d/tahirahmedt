import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio of full-stack projects by Tahir Ahmed T (tahirahmedt) including AI tools, e-commerce platforms, and social media applications built with React, Next.js, Node.js, and Firebase.",
  alternates: {
    canonical: "/projects",
  },
  keywords: [
    "tahirahmedt",
    "projects",
    "portfolio",
    "web development",
    "React",
    "Next.js",
    "Full stack",
  ],
  openGraph: {
    title: "Projects — Tahir Ahmed T (tahirahmedt)",
    description: "Portfolio of full-stack web development projects.",
    url: "https://tahirahmedt.com/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Projects",
            description: "Portfolio of full-stack web development projects",
            url: "https://tahirahmedt.com/projects",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((project, index) => ({
                "@type": "CreativeWork",
                position: index + 1,
                name: project.name,
                description: project.description,
                url: project.live,
              })),
            },
          }),
        }}
      />
      <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-10 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-12">
            Projects
          </h1>
          <p className="text-gray-11">
            Selected full-stack apps, AI tools, and UI experiments.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
