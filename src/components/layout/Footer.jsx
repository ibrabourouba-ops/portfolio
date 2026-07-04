import { NAV_LINKS, SITE } from "../../constants";
import { SOCIALS } from "../../data/socials";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 dark:border-white/10 bg-paper dark:bg-ink">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-ink dark:text-paper">
              {SITE.name.split(" ")[0]}<span className="text-primary">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-ink/60 dark:text-paper/60">{SITE.tagline}</p>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ id, label, href, icon: Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 dark:border-white/10 text-ink/60 dark:text-paper/60 transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-ink/40 dark:text-paper/40">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-ink/60 dark:text-paper/60 hover:text-primary"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-ink/40 dark:text-paper/40">
              Get in touch
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink/60 dark:text-paper/60">
              <li>{SITE.email}</li>
              <li>{SITE.phone}</li>
              <li>{SITE.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/10 dark:border-white/10 pt-6 text-xs text-ink/40 dark:text-paper/40 sm:flex-row">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>Built with React, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
