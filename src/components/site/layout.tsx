import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Instagram, Linkedin, Github, Mail } from "lucide-react";
import { CONTACT } from "@/lib/site-data";
import { portfolioHome, portfolioServicePath, type ClientServicePath, type PortfolioVariant } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function Brand({ className, variant = "client" }: { className?: string; variant?: PortfolioVariant }) {
  return (
    <Link to={portfolioHome(variant)} className={cn("font-display text-[26px] font-extrabold tracking-tight text-foreground", className)} aria-label="Kartik Singh, home">
      kartik<span className="text-orange">.</span>
    </Link>
  );
}

const NAV: { label: string; path: ClientServicePath }[] = [
  { label: "Paid Ads", path: "/paid-ads" },
  { label: "SEO", path: "/seo" },
  { label: "Social Media", path: "/social-media" },
  { label: "Web Development", path: "/web-development" },
];

export function SiteHeader({ variant = "client" }: { variant?: PortfolioVariant }) {
  const [open, setOpen] = useState(false);
  const home = portfolioHome(variant);
  const job = variant === "job";

  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-5 md:px-12">
        <div className="flex min-w-0 items-center gap-5">
          <Brand variant={variant} />
          <div className="hidden h-6 w-px bg-border lg:block" />
          <p className="hidden truncate text-[13px] text-muted-foreground lg:block">{job ? "Digital Marketer" : "Founder & Owner, Woom"}</p>
        </div>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[14px] font-medium text-muted-foreground md:flex">
          <Link to={home} hash="work" className="hover:text-foreground">Work</Link>
          {NAV.map((n) => (
            <Link key={n.path} to={portfolioServicePath(variant, n.path)} className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to={home} hash="contact" className="hidden h-11 place-items-center rounded-full bg-brand px-6 text-[14px] font-semibold text-primary-foreground shadow-cta sm:grid">
            {job ? "Contact me" : "Hire me"}
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-border md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-border bg-background px-5 pb-6 pt-2 md:hidden">
          <Link to={home} hash="work" onClick={() => setOpen(false)} className="block border-b border-border py-4 font-display text-[22px] font-extrabold">Work</Link>
          {NAV.map((n) => (
            <Link key={n.path} to={portfolioServicePath(variant, n.path)} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-display text-[22px] font-extrabold">
              {n.label}
            </Link>
          ))}
          <Link to={home} hash="contact" onClick={() => setOpen(false)} className="mt-5 grid h-12 place-items-center rounded-full bg-brand font-semibold text-primary-foreground shadow-cta">
            {job ? "Contact me" : "Hire me"}
          </Link>
        </nav>
      )}
    </header>
  );
}

export const SOCIALS = [
  { label: "Instagram", href: CONTACT.instagram, icon: Instagram },
  { label: "LinkedIn", href: CONTACT.linkedin, icon: Linkedin },
  { label: "GitHub", href: CONTACT.github, icon: Github },
  { label: "Email", href: `mailto:${CONTACT.email}`, icon: Mail },
] as const;

export function SiteFooter({ variant = "client" }: { variant?: PortfolioVariant }) {
  const job = variant === "job";
  return (
    <footer className="mx-auto max-w-[1280px] px-5 pb-10 md:px-12">
      <div className="grid gap-8 border-t border-border pt-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Brand variant={variant} />
          <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
            {job
              ? "Kartik Singh, Digital Marketer. Performance ads, SEO, social media and websites backed by hands-on experience and measurable results."
              : "Kartik Singh, Founder & Owner of Woom. Performance ads, SEO, social media and websites for brands that want growth, not reports."}
          </p>
        </div>
        <div>
          <p className="text-[13px] font-semibold text-foreground">Services</p>
          <ul className="mt-3 space-y-2 text-[14px] text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.path}><Link to={portfolioServicePath(variant, n.path)} className="hover:text-foreground">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-semibold text-foreground">Say hello</p>
          <a href={`mailto:${CONTACT.email}`} className="mt-3 block break-all text-[14px] text-muted-foreground hover:text-foreground">{CONTACT.email}</a>
          <div className="mt-4 flex gap-2">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target={s.label === "Email" ? undefined : "_blank"} rel="noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground hover:bg-muted">
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-[13px] text-muted-foreground">© 2026 Kartik Singh · {job ? "Digital Marketer" : "Founder, Woom"}</p>
    </footer>
  );
}

export function Section({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("mx-auto max-w-[1280px] scroll-mt-24 px-5 py-16 md:px-12 md:py-24", className)}>
      {children}
    </section>
  );
}

export function SectionTitle({ eyebrow, title, meta }: { eyebrow: string; title: ReactNode; meta?: string }) {
  return (
    <div className="mb-10 grid gap-3 sm:flex sm:items-end sm:justify-between sm:gap-6">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-2 text-[32px] font-extrabold leading-[1.04] text-foreground md:text-[44px]">{title}</h2>
      </div>
      {meta && <p className="text-[14px] font-medium text-muted-foreground">{meta}</p>}
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="inline-flex h-9 items-center rounded-full border border-border bg-muted px-4 text-[13px] font-medium text-foreground">{children}</span>;
}

export function AuditBanner({ title, accent, variant = "client" }: { title?: string; accent?: string; variant?: PortfolioVariant }) {
  const job = variant === "job";
  return (
    <div className="rounded-[28px] bg-brand p-[2px] shadow-brand">
      <div className="grid gap-5 rounded-[26px] bg-background px-6 py-7 sm:flex sm:items-center sm:justify-between md:px-10">
        <p className="font-display text-[26px] font-extrabold leading-tight tracking-tight md:text-[32px]">
          {title ?? (job ? "Need a marketer who" : "Want numbers")} <span className="text-brand">{accent ?? (job ? "owns the result?" : "like these?")}</span>
        </p>
        <Link to={portfolioHome(variant)} hash="contact" className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-brand px-7 text-[15px] font-semibold text-primary-foreground shadow-cta">
          {job ? "Contact me" : "Book a free audit"}
        </Link>
      </div>
    </div>
  );
}
