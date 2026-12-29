import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/hero";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Tahir Ahmed T (tahirahmedt) — Full Stack Developer",
  description:
    "Tahir Ahmed T (tahirahmedt) — Senior SDE at Autodesk and Full Stack Developer with 7+ years of experience in React, Node.js, Next.js, and cloud technologies.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tahir Ahmed T (tahirahmedt) — Full Stack Developer",
    description:
      "Senior SDE at Autodesk with 7+ years of experience building scalable web applications.",
    url: "https://tahirahmedt.com",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Tahir Ahmed T",
            alternateName: ["tahirahmedt", "Tahir Ahmed"],
            url: "https://tahirahmedt.com",
            jobTitle: "Senior Software Development Engineer",
            worksFor: {
              "@type": "Organization",
              name: "Autodesk",
            },
            sameAs: [
              "https://github.com/ttahm3d",
              "https://linkedin.com/in/tahirahmedt",
              "https://blog.tahirahmedt.com",
            ],
            workLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
            },
            knowsAbout: [
              "Full-stack development",
              "React",
              "Next.js",
              "Node.js",
              "TypeScript",
              "AWS",
              "Azure",
            ],
          }),
        }}
      />
      <Hero />

      <section className="max-w-4xl mx-auto px-4 pb-16 space-y-14">
        {/* Experience Highlight */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight text-gray-12">
              Experience
            </h2>
            <Link
              href="/experience"
              className="text-sm font-medium text-accent-11 hover:underline underline-offset-4"
            >
              Full timeline &rarr;
            </Link>
          </div>
          <div className="rounded-xl border border-gray-5 bg-gray-2/50 divide-y divide-gray-5">
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <p className="font-semibold text-gray-12">Autodesk</p>
                <p className="text-sm text-gray-11">
                  Senior SDE &mdash; Marketplace, Next.js &amp; NestJS microservices
                </p>
              </div>
              <span className="font-mono text-xs text-gray-10 shrink-0">
                Dec 2025 &ndash; Present
              </span>
            </div>
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <p className="font-semibold text-gray-12">
                  PricewaterhouseCoopers (PwC)
                </p>
                <p className="text-sm text-gray-11">
                  Senior Associate &mdash; 6+ enterprise apps &amp; 4 GenAI tools
                </p>
              </div>
              <span className="font-mono text-xs text-gray-10 shrink-0">
                Aug 2021 &ndash; Dec 2025
              </span>
            </div>
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <p className="font-semibold text-gray-12">Wipro Technologies</p>
                <p className="text-sm text-gray-11">
                  Project Engineer &mdash; Azure Cloud &amp; React rewrites
                </p>
              </div>
              <span className="font-mono text-xs text-gray-10 shrink-0">
                Jul 2018 &ndash; Aug 2021
              </span>
            </div>
          </div>
        </div>

        {/* Featured Projects */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight text-gray-12">
              Featured Projects
            </h2>
            <Link
              href="/projects"
              className="text-sm font-medium text-accent-11 hover:underline underline-offset-4"
            >
              All projects &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.slice(0, 4).map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
