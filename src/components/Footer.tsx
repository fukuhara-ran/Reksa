import { socials } from "../data/content";

export default function Footer() {
  return (
    <footer className="px-6 sm:px-10 py-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink font-mono text-xs text-grey">
      <div>&#169; 2026 Reksa Panduasa</div>
      <nav aria-label="Social links" className="flex gap-6">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target={social.href.startsWith("mailto") ? undefined : "_blank"}
            rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
            className="text-ink no-underline hover:text-acid transition-colors duration-200"
          >
            {social.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
