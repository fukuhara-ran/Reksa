import { stack } from "../data/content";
import Reveal from "./Reveal";

export default function Stack() {
  return (
    <section id="stack" className="px-6 sm:px-10 py-24 border-b-2 border-ink">
      <Reveal className="flex flex-wrap items-end justify-between gap-5 mb-12">
        <h2 className="text-[30px] sm:text-[52px] font-black uppercase tracking-[-2px] leading-none">
          Skills & Stack
        </h2>
        <p className="max-w-70 text-sm text-grey">
          What I reach for most often, day to day.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0.5 bg-ink">
        {stack.map((category) => (
          <Reveal key={category.name} className="bg-bone p-7 flex flex-col gap-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-grey">
              {category.name}
            </h3>
            <ul className="flex flex-col">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="text-[15px] font-semibold py-2 border-b border-[#ddd8c9] last:border-none leading-tight"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
