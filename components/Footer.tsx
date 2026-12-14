import Link from "next/link";
import { SITE, SOCIAL_LINKS } from "@/lib/config";
import { Logo } from "./Logo";

const nav = [
  { href: "/about", label: "About" },
  { href: "/explore", label: "Explore" },
  { href: "/create", label: "Create" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  return (
    <footer className="border-t border-fg/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Create questionnaires and quizzes, share them, and understand the results.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand">Powered by KeneTech</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold">Pages</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-muted">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-brand">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold">Follow KeneTech</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SOCIAL_LINKS.map((s) =>
              s.url ? (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-fg/15 px-3 py-1.5 text-xs transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand">
                    {s.name}
                  </a>
                </li>
              ) : (
                <li key={s.name}>
                  <span aria-disabled="true" className="inline-block rounded-full border border-dashed border-fg/20 px-3 py-1.5 text-xs text-muted" title="Official link not supplied yet">
                    {s.name}
                  </span>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-fg/10 px-4 py-5 text-center text-xs text-muted sm:px-6">
        © {SITE.year} {SITE.parent}. All rights reserved. {SITE.name}.
      </div>
    </footer>
  );
}
