import { email } from "../data/content";
import Reveal from "./Reveal";

export default function Cta() {
  return (
    <section
      id="contact"
      className="px-6 sm:px-10 py-36 lg:py-40 text-center"
    >
      <Reveal>
        <h2 className="text-[42px] sm:text-[80px] lg:text-[120px] font-black uppercase tracking-[-3px] leading-[0.92]">
          Let's
          <br />
          build.
        </h2>
      </Reveal>
      <Reveal className="mt-11">
        <p className="text-sm text-grey max-w-[320px] mx-auto mb-8 leading-relaxed">
          Have a project in mind? Send me an email and let's talk.
        </p>
        <a
          href={`mailto:${email}?subject=Hey%20Reksa%2C%20let%27s%20work%20together`}
          className="inline-flex items-center gap-3 rounded-full border-2 border-ink bg-ink text-bone px-10 py-4 text-[13px] font-bold uppercase tracking-widest no-underline transition-all duration-250 hover:scale-105 hover:bg-acid hover:text-ink active:scale-[0.98]"
        >
          Say hello
        </a>
      </Reveal>
    </section>
  );
}
