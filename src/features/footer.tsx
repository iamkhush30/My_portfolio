import Link from "next/link";
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/shared/lib/site-config";

const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "My Lab", href: "/#lab" },
  { label: "Vault", href: "/#vault" },
  { label: "Resume", href: siteConfig.links.resume, external: true },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: siteConfig.links.github, handle: "@iamkhush30", icon: Github, external: true },
  { label: "LinkedIn", href: siteConfig.links.linkedin, handle: "in/khush30", icon: Linkedin, external: true },
  { label: "Email", href: `mailto:${siteConfig.links.email}`, handle: siteConfig.links.email, icon: Mail },
];

const navLinkClass =
  "group inline-flex w-fit items-center gap-2 text-sm font-medium text-white/70 transition-colors duration-200 hover:text-[hsl(var(--primary))]";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[var(--dark-bg)] text-[var(--dark-text)]"
      aria-label="Site footer"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_0%,rgba(37,99,235,0.12),transparent_44%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 border-b border-[var(--footer-line)] md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="footer-box border-r-0 px-6 py-9 md:border-r md:px-8 md:py-10 lg:px-12 lg:py-12">
          <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--dark-text)]">
            Khush Makwana
          </h2>
          <p className="mt-5 max-w-[38ch] text-sm leading-7 text-[var(--dark-text-muted)]">
            I’m a self-taught Cloud & DevOps enthusiast with teaching experience in web design. I build hands-on projects with AWS and CI/CD, and create user-focused websites.
          </p>
          <p className="text-nav mt-5 flex items-center gap-2 text-[var(--dark-text-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
            Open to engineering roles and collaborations
          </p>
        </div>

        <div className="footer-box border-r-0 px-6 py-8 md:border-r md:px-8 md:py-10 lg:px-10 lg:py-12">
          <p className="text-label text-[var(--dark-text-muted)]">Explore</p>
          <nav className="mt-5 flex flex-col items-start gap-4" aria-label="Footer navigation">
            {NAV_LINKS.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (opens in new tab)`}
                  className={navLinkClass}
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-45 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <Link key={link.label} href={link.href} className={navLinkClass}>
                  {link.label}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-45 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ),
            )}
          </nav>
        </div>

        <div className="footer-box border-r-0 px-6 py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
          <p className="text-label text-[var(--dark-text-muted)]">Find me online</p>
          <div className="mt-5 flex flex-col gap-3">
            {SOCIAL_LINKS.map(({ label, href, handle, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={`${label}: ${handle}${external ? " (opens in new tab)" : ""}`}
                className="group flex items-center justify-between gap-4 rounded-md border border-white/[0.08] bg-white/[0.02] px-3.5 py-3 transition-colors duration-200 hover:border-white/[0.16] hover:bg-white/[0.05]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Icon
                    className="h-4 w-4 shrink-0 text-white/60 transition-colors group-hover:text-[hsl(var(--primary))]"
                    aria-hidden="true"
                  />
                  <span className="flex min-w-0 flex-col">
                    <span className="text-sm font-medium text-white/85">{label}</span>
                    <span className="truncate text-xs text-white/45">{handle}</span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-white/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--primary))]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8 lg:px-12">
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/45">
          © {currentYear} Khush Makwana
        </p>
        <Link
          href="/"
          className="group inline-flex w-fit items-center gap-2 text-xs font-medium text-white/55 transition-colors hover:text-white"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
};
