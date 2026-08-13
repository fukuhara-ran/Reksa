import { timeline } from "../data/content";
import Reveal from "./Reveal";

export default function Timeline() {
  return (
    <section id="experience" className="px-6 sm:px-10 py-24 lg:py-32 border-b-2 border-ink bg-ink text-bone">
      <Reveal className="mb-14">
        <h2 className="text-[30px] sm:text-[52px] font-black uppercase tracking-[-2px] leading-none">
          Experience
        </h2>
      </Reveal>

      <div className="relative">
        {/* vertical rule */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-[#2a2a24] hidden sm:block" />

        <div className="flex flex-col gap-0">
          {timeline.map((entry, i) => (
            <Reveal
              key={i}
              className="group sm:pl-10 py-8 border-b border-[#2a2a24] last:border-none grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 sm:gap-10"
            >
              {/* period + dot */}
              <div className="relative flex items-start gap-3 sm:block">
                {/* dot on the vertical rule */}
                <span className="hidden sm:block absolute left-[-2.85rem] top-1.5 w-3 h-3 rounded-full border-2 border-acid bg-ink transition-colors duration-300 group-hover:bg-acid" />
                <span className="font-mono text-[12px] uppercase tracking-widest text-grey leading-loose">
                  {entry.period}
                </span>
              </div>

              <div>
                <div className="font-black text-[18px] sm:text-[22px] uppercase tracking-[-0.5px] leading-tight">
                  {entry.role}
                </div>
                <div className="font-mono text-[12px] uppercase tracking-wider text-acid mt-1 mb-3">
                  {entry.company}
                </div>
                <p className="text-[14px] leading-relaxed text-[#b0ad9f] max-w-140">
                  {entry.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
