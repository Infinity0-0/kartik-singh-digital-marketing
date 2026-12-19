import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import { Parallax, Tilt, CountUp } from "@/components/site/motion";
import { MarketingDashboard } from "@/components/home/marketing-dashboard";
import { IMG } from "@/lib/images";
import { META_TOTALS, compact } from "@/lib/site-data";
import { portfolioHome, type PortfolioVariant } from "@/lib/portfolio";

export function Hero({ variant = "client" }: { variant?: PortfolioVariant }) {
  const job = variant === "job";
  const home = portfolioHome(variant);

  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-8 md:px-12 md:pt-14">
      <div className="relative">
        <Parallax speed={-0.08} className="absolute left-0 top-0 hidden xl:block">
          <MarketingDashboard />
        </Parallax>
        <Parallax speed={-0.14} className="absolute right-0 top-0 hidden lg:block">
          <div className="w-[230px] rotate-3 rounded-[22px] border border-border bg-background p-5 shadow-brand">
            <p className="text-[12px] text-muted-foreground">Meta Ads, best campaign</p>
            <p className="mt-1 font-display text-[30px] font-extrabold leading-none text-brand">₹2.81</p>
            <p className="mt-1 text-[12px] text-muted-foreground">per 1,000 people reached</p>
            <svg viewBox="0 0 200 40" className="mt-3 w-full" aria-hidden><defs><linearGradient id="hl" x1="0" x2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--orange)" /></linearGradient></defs><path d="M2 34 L40 30 L70 33 L100 24 L130 26 L160 14 L198 8" fill="none" stroke="url(#hl)" strokeWidth="3" strokeLinecap="round" /></svg>
          </div>
        </Parallax>
        <Parallax speed={-0.04} className="absolute right-16 top-[300px] hidden xl:block">
          <div className="w-[240px] -rotate-2 rounded-[22px] border border-border bg-background p-5 shadow-soft">
            <div className="flex items-center gap-2 text-[12px] text-muted-foreground"><Search size={14} /> Google Search</div>
            <p className="mt-2 text-[14px] font-semibold text-foreground">Academic publishing site reached page 1</p>
            <p className="mt-1 text-[13px] text-muted-foreground">Average position 8.7 in 2 months</p>
          </div>
        </Parallax>

        <div className="relative mx-auto max-w-[620px] py-6 text-center md:py-16">
          <p className="mx-auto mb-5 inline-flex h-9 items-center rounded-full border border-border bg-muted px-4 text-[13px] font-medium">
            {job ? "Kartik Singh · Digital Marketer" : "Kartik Singh · Founder & Owner, Woom"}
          </p>
          <h1 className="text-[46px] font-extrabold leading-[0.98] text-foreground sm:text-[64px] md:text-[84px]">
            Marketing that actually <span className="text-brand">moves numbers</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-relaxed text-muted-foreground">
            {job
              ? "Meta, Google and LinkedIn ads, SEO, scroll-stopping social content and fast websites — with hands-on experience managing over ₹1 lakh of ad spend and reaching 8.7 million people."
              : "Meta, Google and LinkedIn ads, SEO, scroll-stopping social content and fast websites — run by a founder who has managed over ₹1 lakh of ad spend and reached 8.7 million people."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={home} hash="contact" className="inline-flex h-12 items-center rounded-full bg-brand px-7 text-[15px] font-semibold text-primary-foreground shadow-cta">
              {job ? "Contact me" : "Book a free audit"}
            </Link>
            <Link to={home} hash="work" className="inline-flex h-12 items-center rounded-full border border-border px-7 text-[15px] font-semibold hover:bg-ink hover:text-ink-foreground">See my work</Link>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <Tilt className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-ink-foreground md:min-h-[230px]">
          <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand opacity-40 blur-2xl" />
          <p className="relative font-display text-[44px] font-extrabold leading-none">
            {job ? <>kartik<span className="text-orange">.</span></> : <>woom<span className="text-orange">.</span></>}
          </p>
          <div className="relative mt-12 grid gap-4 sm:flex sm:items-end sm:justify-between">
            <p className="max-w-[300px] text-[15px] leading-relaxed opacity-80">
              {job ? "Digital marketer across paid media, SEO, content and web development." : "Performance marketing agency for brands that want growth, not reports."}
            </p>
            <Link to={home} hash={job ? "skills" : "services"} className="inline-flex h-11 w-fit items-center gap-1 rounded-full bg-background px-5 text-[14px] font-semibold text-foreground">
              {job ? "Explore my skills" : "Explore Woom"} <ArrowUpRight size={15} />
            </Link>
          </div>
        </Tilt>
        <Tilt className="relative overflow-hidden rounded-[28px] md:row-span-2">
          <img src={IMG.researchBooks} alt="Research journals and laptop on a desk" loading="lazy" width={1104} height={1472} className="h-full min-h-[320px] w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-ink-foreground">
            <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-widest">Case study</span>
            <p className="mt-3 font-display text-[24px] font-extrabold leading-tight">Research brand: 3M people reached in India</p>
          </div>
        </Tilt>
        <Tilt className="rounded-[28px] border border-border bg-muted p-6">
          <p className="text-[13px] font-semibold text-muted-foreground">Total Meta reach</p>
          <p className="mt-1 font-display text-[32px] font-extrabold"><CountUp value={META_TOTALS.reach} format={compact} /></p>
          <div className="mt-5 flex h-16 items-end gap-2" aria-hidden>
            <div className="h-[25%] flex-1 rounded-md bg-primary/15" /><div className="h-[40%] flex-1 rounded-md bg-primary/25" /><div className="h-[55%] flex-1 rounded-md bg-pink/35" /><div className="h-[72%] flex-1 rounded-md bg-orange/45" /><div className="h-full flex-1 rounded-md bg-brand" />
          </div>
        </Tilt>
        <div className="grid items-center gap-4 rounded-[28px] bg-brand p-8 text-primary-foreground sm:flex sm:justify-between md:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-2">
          <p className="font-display text-[32px] font-extrabold leading-none">{job ? "Let's work together" : "Book a free audit"}</p>
          <Link to={home} hash="contact" className="inline-flex h-12 w-fit items-center rounded-full bg-background px-6 text-[15px] font-semibold text-foreground">{job ? "Contact me →" : "Book my slot →"}</Link>
        </div>
        <Tilt className="rounded-[28px] border border-border bg-background p-6 shadow-soft">
          <p className="text-[13px] font-semibold text-muted-foreground">Impressions delivered</p>
          <p className="mt-1 font-display text-[32px] font-extrabold"><CountUp value={META_TOTALS.impressions} format={compact} /></p>
          <p className="mt-2 text-[13px] text-muted-foreground">across 7 campaigns in 3 ad accounts</p>
        </Tilt>
      </div>
    </section>
  );
}
