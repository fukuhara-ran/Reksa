import { ArrowUpRightIcon } from "@phosphor-icons/react";
import type { Project } from "../data/types";

interface ProjectCardProps {
  project: Project;
  wide: boolean;
}

export default function ProjectCard({ project, wide }: ProjectCardProps) {
  const colClass = wide ? "md:col-span-7" : "md:col-span-5";

  return (
    <div className={`col-span-12 ${colClass}`}>
      <a
        href={project.href ?? undefined}
        target={project.href ? "_blank" : undefined}
        rel={project.href ? "noopener noreferrer" : undefined}
        className={[
          "group relative bg-bone p-7 sm:p-8 min-h-60 sm:min-h-70",
          "flex flex-col justify-between overflow-hidden h-full no-underline",
          "transition-colors duration-400 hover:bg-acid",
          project.href ? "cursor-pointer active:scale-[0.98]" : "cursor-default",
        ].join(" ")}
        tabIndex={project.href ? 0 : -1}
        aria-label={project.href ? `View project: ${project.title}` : undefined}
        onClick={!project.href ? (e) => e.preventDefault() : undefined}
      >
        {/* tag */}
        <div className="font-mono text-xs tracking-wide text-grey transition-colors duration-250 group-hover:text-ink">
          {project.tag}
        </div>

        <div>
          <div className="text-[20px] sm:text-[28px] font-black uppercase tracking-[-1px] mt-auto leading-tight text-ink">
            {project.title}
          </div>
          <div className="text-sm text-[#3a3a34] mt-2 max-w-85 leading-relaxed">
            {project.description}
          </div>
        </div>

        {/* arrow circle */}
        <div className="absolute top-6 right-6 w-10 h-10 rounded-full border-2 border-ink flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] -rotate-45 group-hover:rotate-0">
          <ArrowUpRightIcon size={18} weight="bold" />
        </div>
      </a>
    </div>
  );
}
