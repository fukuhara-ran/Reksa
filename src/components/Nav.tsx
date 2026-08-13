import { useEffect, useState } from "react";

const links = [
  { label: "Skills", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-100 flex items-center justify-between px-6 sm:px-10 py-5 transition-all duration-300 ${
          scrolled
            ? "bg-bone/80 backdrop-blur-md border-b border-ink/10 text-ink"
            : "mix-blend-difference text-bone"
        }`}
      >
        <div className="font-mono font-bold text-base">RP.dev</div>

        {/* desktop links */}
        <div className="hidden md:flex gap-8 text-[13px] uppercase tracking-wider">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative no-underline after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:transition-[width] after:duration-300 hover:after:w-full ${
                scrolled
                  ? "text-ink after:bg-ink"
                  : "text-bone after:bg-bone"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* hamburger */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden flex flex-col gap-1.25 w-7"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-0.5 w-full origin-center transition-transform duration-250 ${
              scrolled ? "bg-ink" : "bg-bone"
            } ${open ? "rotate-45 translate-y-1.75" : ""}`}
          />
          <span
            className={`block h-0.5 w-full transition-opacity duration-200 ${
              scrolled ? "bg-ink" : "bg-bone"
            } ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`block h-0.5 w-full origin-center transition-transform duration-250 ${
              scrolled ? "bg-ink" : "bg-bone"
            } ${open ? "-rotate-45 -translate-y-1.75" : ""}`}
          />
        </button>
      </nav>

      {/* mobile drawer */}
      <div
        className={`nav-drawer fixed inset-0 z-99 bg-ink flex flex-col justify-center px-8 md:hidden ${
          open ? "nav-drawer-open" : ""
        }`}
      >
        <ul className="flex flex-col gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-bone text-[32px] font-black uppercase tracking-[-1px] no-underline hover:text-acid transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
