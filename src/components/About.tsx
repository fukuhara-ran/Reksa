import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="px-6 sm:px-10 py-28 lg:py-32 border-b-2 border-ink bg-ink text-bone grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-14"
    >
      <Reveal>
        <span className="font-mono text-base uppercase tracking-[0.18em] text-grey">
          About Me
        </span>
      </Reveal>
      <Reveal className="text-[20px] sm:text-[28px] lg:text-[36px] font-semibold leading-tight tracking-[-0.5px]">
        I care about code that's{" "}
        <span className="italic font-black text-acid">
          simple, fast, and built to last.
        </span>{" "}
        Every project starts by understanding the actual problem, not jumping to
        the trendiest stack.
      </Reveal>
    </section>
  );
}
