import { useEffect, useState } from "react";

const WORDS = ["Reksa Panduasa", "Fullstack Developer"];
const TYPE_SPEED = 80;
const DELETE_SPEED = 50;
const PAUSE_MS = 2000;

const resumeHref = "/resume.pdf";

const reduce =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Hero() {
  const [displayed, setDisplayed] = useState(reduce ? WORDS[0] : "");
  const [wordIdx, setWordIdx] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    if (reduce) return;
    const target = WORDS[wordIdx];

    if (phase === "typing") {
      if (displayed.length < target.length) {
        const t = setTimeout(
          () => setDisplayed(target.slice(0, displayed.length + 1)),
          TYPE_SPEED
        );
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("deleting"), PAUSE_MS);
        return () => clearTimeout(t);
      }
    }

    if (phase === "deleting") {
      if (displayed.length > 0) {
        const t = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          DELETE_SPEED
        );
        return () => clearTimeout(t);
      } else {
        setWordIdx((i) => (i + 1) % WORDS.length);
        setPhase("typing");
      }
    }
  }, [displayed, phase, wordIdx]);

  return (
    <section className="min-h-dvh flex flex-col justify-center relative px-6 sm:px-10 pt-28 pb-16 border-b-2 border-ink">
      {/* status badge */}
      <div
        className="flex items-center gap-2.5 mb-6 font-mono text-[13px] text-grey animate-fade-up"
        style={{ animationDelay: "0ms" }}
      >
        <span className="w-2 h-2 rounded-full bg-acid animate-dot-pulse" />
        {"</>"} open to new opportunities
      </div>

      <h1 className="font-black uppercase leading-[0.9] tracking-[-3px] text-[44px] sm:text-[72px] lg:text-[132px]">
        {/* "I am" - rise */}
        <span className="block overflow-hidden">
          <span
            className="block animate-rise"
            style={{ animationDelay: "100ms" }}
          >
            I am
          </span>
        </span>

        {/* typewriter word - rise */}
        <span className="block overflow-hidden">
          <span
            className="block animate-rise"
            style={{ animationDelay: "200ms" }}
          >
            <span className="text-transparent" style={{ WebkitTextStroke: "1px var(--color-ink)" }}>
              {displayed}
            </span>
            <span className="animate-blink-cursor border-r-[3px] border-ink sm:border-r-4 lg:border-r-[6px] text-transparent">&zwnj;</span>
          </span>
        </span>
      </h1>

      <div
        className="mt-9 max-w-130 flex flex-wrap items-end justify-between gap-6 animate-fade-up"
        style={{ animationDelay: "400ms" }}
      >
        <p className="text-lg leading-relaxed text-[#3a3a34]">
          Fullstack developer building fast, reliable products end-to-end,
          from database schema to pixel-perfect interface.
        </p>
        <div className="font-mono text-[13px] text-grey whitespace-nowrap">
          Based in Indonesia, working worldwide
        </div>
      </div>

      <div
        className="mt-11 flex flex-wrap gap-4 animate-fade-up"
        style={{ animationDelay: "550ms" }}
      >
        <a
          href="#work"
          className="rounded-full border-2 border-ink bg-ink text-bone px-8 py-3.5 text-[13px] font-bold uppercase tracking-wider no-underline transition-all duration-200 hover:-translate-y-1 hover:bg-acid hover:text-ink active:scale-[0.98]"
        >
          View Work
        </a>
        <a
          href="#contact"
          className="rounded-full border-2 border-ink px-8 py-3.5 text-[13px] font-bold uppercase tracking-wider no-underline transition-all duration-200 hover:-translate-y-1 hover:bg-acid hover:text-ink active:scale-[0.98]"
        >
          Get in Touch
        </a>
        <a
          href={resumeHref}
          download
          className="rounded-full border-2 border-ink px-8 py-3.5 text-[13px] font-bold uppercase tracking-wider no-underline transition-all duration-200 hover:-translate-y-1 hover:bg-acid hover:text-ink active:scale-[0.98]"
        >
          Resume
        </a>
      </div>
    </section>
  );
}
