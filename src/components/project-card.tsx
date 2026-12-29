import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export function ProjectCard({ project }: { project: IProject }) {
  return (
    <article className="group rounded-xl border border-gray-5 bg-gray-2/50 hover:bg-gray-2 hover:border-gray-7 p-5 transition-all duration-200 flex flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-gray-12 group-hover:text-accent-11 transition-colors">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              {project.name}
              <FaExternalLinkAlt className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
          </h3>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} GitHub repository`}
            className="text-gray-10 hover:text-gray-12 p-1.5 rounded-md hover:bg-gray-4/60 transition-colors"
          >
            <FaGithub className="w-4 h-4" />
          </a>
        </div>
        <p className="text-sm text-gray-11 leading-relaxed">
          {project.description}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-gray-5 bg-gray-1 text-gray-11"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
