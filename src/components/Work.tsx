import { projects } from "../data/content";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="px-6 sm:px-10 py-28 lg:py-32 border-b-2 border-ink">
      <Reveal className="flex flex-wrap items-end justify-between gap-5 mb-14">
        <h2 className="text-[30px] sm:text-[52px] font-black uppercase tracking-[-2px] leading-none">
          Selected
          <br />
          Projects
        </h2>
        <p className="max-w-70 text-sm text-grey">
          A few things I've shipped recently, across frontend, backend, and
          everything in between.
        </p>
      </Reveal>

      <div className="grid grid-cols-12 gap-0.5 bg-ink">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            wide={i % 2 === 0}
          />
        ))}
      </div>
    </section>
  );
}
