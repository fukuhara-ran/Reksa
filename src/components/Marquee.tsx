import { techMarquee } from "../data/content";

function Strip() {
  return (
    <div aria-hidden="true" className="flex shrink-0">
      {techMarquee.map((tech, i) => (
        <span
          key={i}
          className="flex items-center font-mono text-[13px] uppercase tracking-widest whitespace-nowrap"
        >
          <span className="px-6">{tech}</span>
          <span className="text-acid opacity-60">/</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="border-b-2 border-ink overflow-hidden py-4 bg-ink text-bone select-none">
      <div className="flex w-max animate-marquee">
        <Strip />
        <Strip />
      </div>
    </div>
  );
}
