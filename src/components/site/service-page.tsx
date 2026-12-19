import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader, SiteFooter, Section, SectionTitle, Chip, AuditBanner } from "./layout";
import { Reveal, Tilt } from "./motion";
import { SERVICES } from "@/lib/site-data";
import { portfolioHome, portfolioServicePath, type ClientServicePath, type PortfolioVariant } from "@/lib/portfolio";

export type ServicePageProps = {
  path: ClientServicePath;
  variant?: PortfolioVariant;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  heroImg: string;
  heroAlt: string;
  offers: { title: string; text: string }[];
  results?: ReactNode;
  middle?: ReactNode;
  process: string[];
  tools: string[];
  faq: { q: string; a: string }[];
};

export function ServicePage(p: ServicePageProps) {
  const variant = p.variant ?? "client";
  const job = variant === "job";
  const home = portfolioHome(variant);

  return (
    <>
      <SiteHeader variant={variant} />
      <main>
        <section className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 pt-10 pb-6 md:px-12 md:pt-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-muted-foreground"><Link to={home} className="hover:text-foreground">Home</Link> / <span className="text-foreground">{p.eyebrow}</span></nav>
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 className="mt-3 text-[44px] font-extrabold leading-[0.98] md:text-[68px]">{p.title} <span className="text-brand">{p.accent}</span></h1>
            <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-muted-foreground">{p.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={home} hash="contact" className="inline-flex h-12 items-center rounded-full bg-brand px-7 text-[15px] font-semibold text-primary-foreground shadow-cta">{job ? "Contact me" : "Book a free audit"}</Link>
              <Link to={home} hash="work" className="inline-flex h-12 items-center rounded-full border border-border px-7 text-[15px] font-semibold hover:bg-ink hover:text-ink-foreground">See case studies</Link>
            </div>
          </div>
          <Tilt>
            <img src={p.heroImg} alt={p.heroAlt} fetchPriority="high" width={1536} height={960} className="aspect-[16/11] w-full rotate-1 rounded-[28px] border-4 border-background object-cover shadow-brand" />
          </Tilt>
        </section>

        <Section>
          <SectionTitle eyebrow="What's included" title="Everything you need, nothing you don't" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.offers.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 80}>
                <Tilt className="h-full">
                  <div className="h-full rounded-[28px] border border-border bg-background p-6 shadow-soft">
                    <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-brand text-primary-foreground"><Check size={18} /></span>
                    <h3 className="mt-6 text-[22px] font-extrabold leading-tight">{o.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{o.text}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </Section>

        {p.results && <Section>{p.results}</Section>}
        {p.middle}

        <Section>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionTitle eyebrow="Process" title="How we'll work" />
              <ol className="space-y-3">
                {p.process.map((s, i) => (
                  <li key={s} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-[22px] border border-border p-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-display text-[15px] font-extrabold text-primary-foreground">{i + 1}</span>
                    <p className="self-center text-[15px] leading-relaxed text-foreground">{s}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <SectionTitle eyebrow="Tools" title="What I work with" />
              <div className="flex flex-wrap gap-2">{p.tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>
            </div>
          </div>
        </Section>

        <Section>
          <SectionTitle eyebrow="FAQ" title="Good questions" />
          <div className="grid gap-3">
            {p.faq.map((f) => (
              <details key={f.q} className="group rounded-[22px] border border-border p-5 open:bg-muted">
                <summary className="cursor-pointer list-none font-display text-[19px] font-extrabold">
                  <span className="grid grid-cols-[minmax(0,1fr)_auto] gap-4">{f.q}<span className="text-brand transition-transform group-open:rotate-45">+</span></span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section>
          <AuditBanner variant={variant} title={job ? "Looking for a digital marketer" : "Ready to grow"} accent={job ? "for your team?" : "your brand?"} />
          <p className="mt-12 eyebrow">More services</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {SERVICES.filter((s) => s.to !== p.path).map((s) => (
              <Link key={s.to} to={portfolioServicePath(variant, s.to)} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-[22px] border border-border p-5 hover:bg-muted">
                <span className="min-w-0"><span className="block font-semibold">{s.title}</span><span className="block truncate text-[13px] text-muted-foreground">{s.line}</span></span>
                <ArrowRight size={18} className="text-muted-foreground group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter variant={variant} />
    </>
  );
}

export function serviceHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
