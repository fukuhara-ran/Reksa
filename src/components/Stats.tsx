import { stats } from "../data/content";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 border-b-2 border-ink">
      {stats.map((stat, i) => (
        <Reveal
          key={stat.label}
          className={`px-6 sm:px-8 py-12 sm:py-14 ${
            i % 2 === 0 ? "border-r-2 border-ink" : ""
          } ${i < 2 ? "border-b-2 lg:border-b-0 border-ink" : ""} ${
            i === 2 ? "lg:border-r-2 lg:border-ink" : ""
          }`}
        >
          <div className="text-[32px] sm:text-[52px] font-black tracking-[-2px] leading-none">
            {typeof stat.value === "string"
              ? stat.value
              : <stat.value size={52} weight="bold" />}
          </div>
          <div className="mt-2 text-[11px] uppercase tracking-[0.18em] text-grey">
            {stat.label}
          </div>
        </Reveal>
      ))}
    </section>
  );
}
