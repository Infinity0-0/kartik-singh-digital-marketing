import { Link } from "@tanstack/react-router";
import { Search, TrendingUp, Instagram, Code2, ArrowRight, ShieldCheck, Gauge, MessageCircle, Target } from "lucide-react";
import { SiteHeader, SiteFooter, Section, SectionTitle, Chip, AuditBanner } from "@/components/site/layout";
import { Reveal, Tilt, CountUp } from "@/components/site/motion";
import { GrowthChart, BarList } from "@/components/site/charts";
import { ContactSection } from "@/components/site/contact";
import { Hero } from "@/components/home/hero";
import { CaseStack } from "@/components/home/case-stack";
import { IMG } from "@/lib/images";
import { CAMPAIGNS, GROWTH, META_TOTALS, SEO_TOTALS, SERVICES, compact, formatInr } from "@/lib/site-data";
import { portfolioHome, portfolioServicePath, type ClientServicePath, type PortfolioVariant } from "@/lib/portfolio";

const ICONS = { trend: TrendingUp, search: Search, insta: Instagram, code: Code2 } as const;

type JourneyItem = { step: string; title: string; text: string; highlight?: boolean };

const JOURNEY: JourneyItem[] = [
  { step: "School", title: "Bal Jyoti Public School", text: "Senior Secondary (CBSE), 2021–22. First Instagram page, first taste of what an audience can do." },
  { step: "Degree", title: "BCA, Modern College", text: "Modern College of Professional Studies (CCS University), Ghaziabad, 2022–25. Code by day, marketing by night." },
  { step: "Adroid", title: "Digital marketing", text: "Learned campaigns, content calendars and client reporting at a working agency." },
  { step: "Shiphere", title: "Custom code & Python", text: "Built custom-coded pages and Python backend logic for a logistics-tech product." },
  { step: "Iara Research", title: "Digital Marketing Executive", text: "Owned SEO, Meta Ads, Google Ads, websites and social for research and education brands." },
];

const SKILLS: { group: string; items: string[] }[] = [
  { group: "Paid media", items: ["Meta Ads", "Google Ads", "LinkedIn Ads", "Advantage+ campaigns", "Performance Max", "Retargeting & lookalikes", "A/B creative testing", "Pixel & Conversions API"] },
  { group: "SEO", items: ["On-page SEO", "Off-page SEO", "Technical SEO", "Keyword research", "SEO audits", "Local SEO & Google Business Profile", "Link building", "Core Web Vitals", "AI search optimisation (AEO)"] },
  { group: "Content & social", items: ["Instagram & Facebook post design", "Reels & short-form video", "AI-assisted video creation", "Carousels", "Content calendars", "Email marketing"] },
  { group: "Web", items: ["Custom-coded websites", "WordPress", "Shopify e-commerce", "Landing pages"] },
  { group: "Tools", items: ["Google Search Console", "Semrush", "Moz", "Hotjar", "Google Keyword Planner", "Meta Business Suite", "Canva", "Adobe Express", "CapCut"] },
];

const CLIENT_FAQ = [
  { q: "Do you work with small brands or only big budgets?", a: "Both. Some of my best results came from modest budgets: the research brand campaign reached almost 3 million people on about ₹8,400. A smaller budget simply means we pick one channel, prove it works, and then scale." },
  { q: "Which is better for me, Meta Ads or Google Ads?", a: "Google Ads catches people who are already searching for what you sell, so it suits clear, high-intent services. Meta Ads creates demand by showing your brand to people who match your ideal customer, so it suits awareness, launches, e-commerce and anything visual. Most growing brands need both, in the right order, and the free audit is where we decide that order." },
  { q: "How long does SEO take to show results?", a: "Technical and on-page fixes can move rankings within weeks; one academic publishing site reached an average position of 8.7, which is page one, inside two months. Competitive keywords take three to six months of steady content and links. I'll always tell you honestly which keywords are realistic." },
  { q: "Will I own my ad accounts, pages and website?", a: "Always. Ad accounts, Search Console, social pages, domains and website logins stay in your name. I work as a partner with access, so if we ever stop working together, nothing is held hostage." },
  { q: "What do I get in the free audit?", a: "A 20-minute call and a short written review covering your ads, Google visibility, social profiles and website speed, with the three changes I'd make first. No obligation, no hard sell." },
];

const JOB_FAQ = [
  { q: "Which marketing channels have you handled?", a: "I have hands-on experience across Meta Ads, Google Ads, SEO, social content and marketing websites. At Iara Research Solutions, my Digital Marketing Executive role brought those channels together for research and education brands." },
  { q: "What kind of campaign results have you delivered?", a: "Across three Meta ad accounts and seven awareness campaigns, I managed ₹1,05,585.65 in spend, reached 8,743,251 people and delivered 20,122,672 impressions. The most efficient campaign reached 1,000 people for ₹2.81." },
  { q: "Can you work across creative and technical tasks?", a: "Yes. My BCA and custom-coding experience help me work comfortably with landing pages, tracking and technical SEO, while my content work covers post design, reels, captions and AI-assisted video creation." },
  { q: "Which tools do you use?", a: "My working toolkit includes Meta Ads Manager, Google Ads, Search Console, Semrush, Moz, Hotjar, Keyword Planner, Canva, Adobe Express and CapCut, alongside WordPress, Shopify, React and Python where the project needs them." },
  { q: "How do you approach reporting?", a: "I separate reach, impressions, rankings, leads and sales so each metric keeps its meaning. Reports explain what changed, what the numbers say and what I recommend doing next, with accounts and source data available for verification." },
];

export function HomePage({ variant = "client" }: { variant?: PortfolioVariant }) {
  const job = variant === "job";
  const home = portfolioHome(variant);
  const journey: JourneyItem[] = [
    ...JOURNEY,
    job
      ? { step: "Today", title: "Digital Marketer", text: "Bringing paid media, SEO, content and code together around measurable growth.", highlight: true }
      : { step: "Today", title: "Founder & Owner, Woom", text: "Bringing all of it under one roof for brands that want growth they can measure.", highlight: true },
  ];
  const faq = job ? JOB_FAQ : CLIENT_FAQ;
  const promises = job
    ? [
        { t: "Direct ownership", d: "I take responsibility for the work from planning through execution and reporting, with clear communication at every stage." },
        { t: "Honest numbers", d: "I report reach as reach and leads as leads. If something is not working, I surface it early and bring a practical fix." },
        { t: "Full-funnel thinking", d: "Ads, SEO, content and websites inform one another, so each channel supports the same business goal." },
      ]
    : [
        { t: "Founder-level attention", d: "You work with me directly. No hand-offs to a junior account manager after the sales call, and no waiting a week for answers." },
        { t: "Honest numbers", d: "I report reach as reach and leads as leads. If something isn't working, you'll hear it from me first, along with the fix." },
        { t: "One team, full funnel", d: "Ads, SEO, content and the website live under one roof, so every channel pushes in the same direction." },
      ];

  return (
    <>
      <SiteHeader variant={variant} />
      <main>
        <Hero variant={variant} />

        <Section id="about">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="relative mx-auto w-full max-w-[420px]">
              <div className="-rotate-3 rounded-[28px] border border-border bg-background p-3 shadow-brand">
                <img src={IMG.founderDesk} alt={job ? "Digital marketer working on a laptop with marketing charts" : "Founder at work on a laptop with marketing charts"} loading="lazy" width={1104} height={1472} className="aspect-[4/5] w-full rounded-[22px] object-cover" />
              </div>
              <span className="absolute -bottom-3 left-8 -rotate-3 rounded-full bg-brand px-4 py-1.5 text-[12px] font-semibold uppercase tracking-widest text-primary-foreground">{job ? "Kartik Singh · Digital Marketer" : "Founder & Owner, Woom"}</span>
            </Reveal>
            <Reveal delay={100}>
              <p className="eyebrow">{job ? "My journey" : "My story"}</p>
              <h2 className="mt-3 text-[44px] font-extrabold leading-[0.98] md:text-[60px]">
                {job ? <>Marketing craft, built through <span className="text-brand">real work</span></> : <>From freelancer to <span className="text-brand">founder</span></>}
              </h2>
              <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-muted-foreground">
                {job ? (
                  <>
                    <p>I'm Kartik Singh, a digital marketer who likes to understand why a campaign works, not simply whether it ran. I started with one laptop and a curiosity about why one post found an audience while the next one disappeared. That curiosity still shapes how I plan, test and improve every campaign.</p>
                    <p>While studying for my BCA, I worked across three very different teams. At Adroid I learned the rhythm of agency life: briefs, calendars, deadlines and reporting progress clearly. At Shiphere I wrote custom code and Python backend logic, which taught me how websites and products work under the hood. At Iara Research Solutions, as Digital Marketing Executive, I handled SEO, Meta Ads, Google Ads, custom-coded and WordPress websites and social media for research and education brands reaching scholars in India and abroad.</p>
                    <p>Today, I bring that combined experience to paid media, search, content and web projects. My focus is straightforward: connect each marketing activity to a number that matters, explain the result clearly and keep improving it through structured testing.</p>
                  </>
                ) : (
                  <>
                    <p>I'm Kartik Singh, the founder and owner of Woom. I started the way most marketers in India do: one client, one laptop and a lot of late nights trying to understand why one post exploded and the next one died. That curiosity never left. Every campaign I've run since has been an experiment I wanted to understand, not just a task to finish.</p>
                    <p>While studying for my BCA, I worked across three very different teams. At Adroid I learned the rhythm of agency life: briefs, calendars, deadlines and clients who want to see progress every week. At Shiphere I wrote custom code and Python backend logic, which taught me how websites and products actually work under the hood. At Iara Research Solutions, as Digital Marketing Executive, I owned everything — SEO, Meta Ads, Google Ads, custom-coded and WordPress websites and social media — for research and education brands selling to scholars in India and abroad.</p>
                    <p>Woom is the result of all of that. It's a digital marketing agency built around one simple promise: every rupee you spend should be traceable to reach, rankings, leads or sales. No vanity dashboards. No mystery retainers. Just clear work and numbers you can check yourself.</p>
                  </>
                )}
              </div>
              <p className="mt-6 font-semibold text-foreground">Kartik Singh</p>
            </Reveal>
          </div>

          <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {journey.map((j, i) => (
              <Reveal key={j.step} delay={i * 70}>
                <li className={j.highlight ? "h-full rounded-[22px] bg-brand p-5 text-primary-foreground shadow-brand" : "h-full rounded-[22px] border border-border p-5"}>
                  <p className={j.highlight ? "text-[12px] font-semibold uppercase tracking-widest opacity-85" : "eyebrow"}>{j.step}</p>
                  <p className="mt-2 font-display text-[19px] font-extrabold leading-tight">{j.title}</p>
                  <p className={j.highlight ? "mt-2 text-[13px] leading-relaxed opacity-90" : "mt-2 text-[13px] leading-relaxed text-muted-foreground"}>{j.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section id="services">
          <Reveal>
            <div className="relative grid gap-8 overflow-hidden rounded-[28px] bg-brand p-8 text-primary-foreground shadow-brand md:p-10 lg:grid-cols-[1fr_auto_auto] lg:items-center">
              <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-background/10" />
              <div className="relative">
                <p className="font-display text-[56px] font-extrabold leading-none md:text-[72px]">{job ? <>kartik<span className="opacity-60">.</span></> : <>woom<span className="opacity-60">.</span></>}</p>
                <p className="mt-3 text-[17px] opacity-90">{job ? "Digital marketing across the full customer journey" : "A growth-first digital marketing agency"}</p>
              </div>
              <div className="relative flex flex-wrap gap-3">
                {[[compact(META_TOTALS.reach) + "+", "people reached"], [compact(META_TOTALS.impressions) + "+", "impressions"], ["4", "core services"]].map(([v, l]) => (
                  <div key={l} className="rounded-[18px] border border-primary-foreground/30 bg-primary-foreground/15 px-5 py-3">
                    <p className="font-display text-[24px] font-extrabold leading-none">{v}</p>
                    <p className="mt-1 text-[12px] opacity-85">{l}</p>
                  </div>
                ))}
              </div>
              <Link to={home} hash="contact" className="relative inline-flex h-12 w-fit items-center rounded-full bg-background px-6 text-[15px] font-semibold text-foreground">{job ? "Discuss an opportunity ↗" : "Work with Woom ↗"}</Link>
            </div>
          </Reveal>

          <div className="mt-16 max-w-3xl space-y-4 text-[16px] leading-relaxed text-muted-foreground">
            {job ? (
              <>
                <p>I work across the full marketing journey: planning and optimising campaigns, writing and designing content, and improving the websites that receive the traffic. This connected experience helps me spot whether a problem belongs to the audience, the message, the search strategy or the landing page — and fix the right part instead of treating every channel separately.</p>
                <p>Each of the four areas below has its own page with my process, tools and real, anonymised results. Together they show how I approach digital marketing as a measurable, connected system.</p>
              </>
            ) : (
              <>
                <p>Woom works with founders and marketing teams who are tired of agencies that send long reports and short results. We plan, launch and optimise campaigns ourselves, write and design content in-house, and build the websites those campaigns send traffic to. Because one team owns the whole journey — from the first ad impression to the final checkout page — nothing gets lost between vendors, and every fix happens fast.</p>
                <p>Each of the four services below has its own page with the full process, the tools we use and real, anonymised results. Start with the one that matches your biggest problem today.</p>
              </>
            )}
          </div>

          <div className="mt-10">
            <SectionTitle eyebrow="Services" title={job ? "What I bring to your team" : "What I can do for your brand"} meta={job ? "4 connected skill sets" : "4 ways we grow brands"} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s, i) => {
                const Icon = ICONS[s.icon];
                return (
                  <Reveal key={s.to} delay={i * 80}>
                    <Tilt className="h-full">
                      <Link to={portfolioServicePath(variant, s.to)} className="group flex h-full flex-col rounded-[28px] border border-border bg-background p-6 shadow-soft hover:shadow-brand">
                        <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-brand text-primary-foreground"><Icon size={20} /></span>
                        <h3 className="mt-12 text-[26px] font-extrabold group-hover:text-brand">{s.title}</h3>
                        <p className="mt-1 text-[14px] text-muted-foreground">{s.line}</p>
                        <span className="mt-6 inline-flex items-center gap-1 text-[14px] font-semibold">Learn more <ArrowRight size={14} /></span>
                      </Link>
                    </Tilt>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <ServiceStory
              variant={variant} img={IMG.adsDashboard} alt="Laptop showing an ad performance dashboard" to="/paid-ads" title="Performance ads on Meta, Google & LinkedIn"
              text="Paid ads are the fastest way to put your brand in front of the right people, but only if the targeting, creative and budget are tuned every week. I've managed ₹1,05,585 of Meta spend across three ad accounts and seven awareness campaigns, reaching 8,743,251 people at an average of ₹12.08 per 1,000. On Google I build search and Performance Max campaigns around buying-intent keywords, and on LinkedIn I reach decision-makers by job title, industry and company size for B2B brands."
            />
            <ServiceStory
              variant={variant} img={IMG.seoSearch} alt="Search ranking graph on a monitor" to="/seo" title="SEO that earns page one"
              text="SEO is the channel that keeps paying after you stop spending. My process covers keyword research, on-page optimisation, technical SEO, internal linking, off-page link building and local SEO for businesses that serve a city or region. I also prepare content for AI answers in Google and chat assistants, where structured, trustworthy pages now win visibility. On one academic publishing site, this took the average Google position to 8.7 — page one — within two months, and on another project page speed improved by 4.5."
            />
            <ServiceStory
              variant={variant} img={IMG.socialShoot} alt="Phone on a tripod filming a product flat lay" to="/social-media" title="Social media, posts & video"
              text="Attention on Instagram and Facebook is earned in the first second. I design posts and carousels that explain one idea clearly, and create reels and short videos — including AI-assisted video for brands that need volume without a full production crew. An education brand carousel I ran delivered 7,267,795 impressions and was marked high performing by Meta. Content calendars, captions, hashtags and community replies are all part of the service."
            />
            <ServiceStory
              variant={variant} img={IMG.webdevCode} alt="Code editor next to a website preview" to="/web-development" title="Websites: custom, WordPress & Shopify"
              text="Your ads and SEO are only as good as the page they land on. I build fast, mobile-first websites three ways: custom-coded when you need something unique, WordPress when you want to publish and update content easily, and Shopify when you sell products online and need secure payments, inventory and shipping out of the box. Every site launches with clean SEO structure, speed optimisation and tracking ready for your campaigns."
            />
          </div>
        </Section>

        <Section id="work">
          <SectionTitle eyebrow="Work" title="Case studies" meta="Client names kept private" />
          <p className="mb-10 max-w-3xl text-[16px] leading-relaxed text-muted-foreground">
            Every number below comes from real ad accounts and Google Search Console data. To respect my clients' privacy, brands are described by their industry rather than their names, and no screenshots or personal data are shown. Scroll to move through the stack.
          </p>
          <CaseStack variant={variant} />
        </Section>

        <Section id="results">
          <SectionTitle eyebrow="Numbers" title="Results that speak" meta="Meta Ads + Google Search Console" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: META_TOTALS.reach, f: (n: number) => Math.round(n).toLocaleString("en-IN"), l: "people reached on Meta" },
              { v: META_TOTALS.impressions, f: (n: number) => Math.round(n).toLocaleString("en-IN"), l: "ad impressions delivered" },
              { v: META_TOTALS.spend, f: (n: number) => formatInr(n), l: "ad spend managed" },
              { v: META_TOTALS.avgCostPer1k, f: (n: number) => formatInr(n, 2), l: "average cost per 1,000 reached" },
            ].map((s) => (
              <Tilt key={s.l} className="rounded-[28px] border border-border bg-background p-6 shadow-soft">
                <p className="font-display text-[30px] font-extrabold leading-none text-brand md:text-[34px]"><CountUp value={s.v} format={s.f} /></p>
                <p className="mt-2 text-[14px] text-muted-foreground">{s.l}</p>
              </Tilt>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[24px] font-extrabold">Research brand, India: reach & impressions growth</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Each point is a cumulative snapshot of the same campaign as it ran. Reach is the number of unique people who saw the ads; impressions count every time an ad was shown. The gap between the lines shows healthy repeat viewing without wasting budget.</p>
              <GrowthChart className="mt-6" series={[{ label: "Reach", values: GROWTH.researchIndiaReach, tone: "primary" }, { label: "Impressions", values: GROWTH.researchIndiaImpressions, tone: "orange" }]} />
            </div>
            <div className="rounded-[28px] border border-border bg-background p-6 md:p-8">
              <h3 className="text-[24px] font-extrabold">Reach by campaign</h3>
              <p className="mt-2 mb-6 text-[14px] text-muted-foreground">Seven awareness campaigns, three ad accounts.</p>
              <BarList items={CAMPAIGNS.map((c) => ({ label: c.name, sub: c.market, value: c.reach }))} format={compact} />
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[["8.7", "best average Google position (page 1)"], [SEO_TOTALS.impressions.toLocaleString("en-IN"), "Google search impressions across 3 sites"], ["+4.5", "page speed improvement on a publication site"]].map(([v, l]) => (
              <div key={l} className="rounded-[22px] border border-border p-5">
                <p className="font-display text-[28px] font-extrabold">{v}</p>
                <p className="mt-1 text-[14px] text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
          <div className="mt-8"><AuditBanner variant={variant} /></div>
        </Section>

        <Section id="approach">
          <SectionTitle eyebrow="How I work" title={<>A simple process, <span className="text-brand">done properly</span></>} />
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            <img src={IMG.strategyWall} alt="Strategy wall with sticky notes and charts" loading="lazy" width={1536} height={960} className="h-full min-h-[280px] w-full rounded-[28px] object-cover" />
            <div className="grid gap-4">
              {[
                { icon: Target, t: "1. Audit & goals", d: "We start by looking at what already exists: your ad accounts, Search Console, social profiles and website speed. Then we agree on one or two goals that matter to the business — reach in a new market, page-one rankings for a service, or more enquiries — instead of chasing ten metrics at once." },
                { icon: MessageCircle, t: "2. Strategy & creative", d: "I map audiences, keywords and content angles, then build the creative: ad copy, carousels, reels and landing pages. Every piece has a job and a way to measure whether it did that job." },
                { icon: Gauge, t: "3. Launch & optimise", d: "Campaigns go live with small tests first. Each week I cut what isn't working, move budget to what is, refresh creatives before they fatigue and fix pages that leak visitors. This is where cost per 1,000 people reached drops to numbers like ₹2.81." },
                { icon: ShieldCheck, t: "4. Clear reporting", d: "You get a plain-language update with the numbers that matter, what we learned and what we'll do next. You own every account and can check every figure yourself." },
              ].map((s) => (
                <div key={s.t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-[22px] border border-border p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-brand text-primary-foreground"><s.icon size={18} /></span>
                  <div>
                    <p className="font-display text-[19px] font-extrabold">{s.t}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills">
          <SectionTitle eyebrow="Skills" title="What's in the toolkit" meta="Updated for 2026" />
          <p className="mb-8 max-w-3xl text-[16px] leading-relaxed text-muted-foreground">
            Digital marketing changes every quarter. Meta's Advantage+ campaigns now lean on broad audiences and strong creative, Google's Performance Max blends search, YouTube and display, and search itself is shifting towards AI-generated answers. I keep my toolkit current so your campaigns use what works now, not what worked three years ago.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {SKILLS.map((g) => (
              <div key={g.group} className="rounded-[28px] border border-border p-6">
                <p className="font-display text-[20px] font-extrabold">{g.group}</p>
                <div className="mt-4 flex flex-wrap gap-2">{g.items.map((i) => <Chip key={i}>{i}</Chip>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects">
          <SectionTitle eyebrow="Projects" title="Things I've built and grown" />
          <div className="grid gap-5 md:grid-cols-2">
            <a href="https://www.setusync.space" target="_blank" rel="noreferrer" className="group rounded-[28px] border border-border bg-muted p-7 hover:shadow-brand">
              <p className="eyebrow">Product · Web app</p>
              <h3 className="mt-3 text-[30px] font-extrabold group-hover:text-brand">Setu ↗</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">Instant, secure file sharing and real-time collaboration across devices. Send a file from your phone to your laptop in seconds, without cables, logins or compression. Designed, built and launched end to end.</p>
              <p className="mt-4 text-[13px] font-medium text-foreground">setusync.space</p>
            </a>
            <a href="https://vrspublication.com" target="_blank" rel="noreferrer" className="group rounded-[28px] border border-border bg-muted p-7 hover:shadow-brand">
              <p className="eyebrow">SEO & growth</p>
              <h3 className="mt-3 text-[30px] font-extrabold group-hover:text-brand">Visionary Research Solutions LLP ↗</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">An academic research publication and manuscript preparation service that helps researchers, scholars and professors publish in indexed journals such as Scopus, Web of Science, ABDC and PubMed. Work covered on-page, off-page and technical SEO and internal linking.</p>
              <p className="mt-4 text-[13px] font-medium text-foreground">vrspublication.com</p>
            </a>
          </div>
        </Section>

        <Section id="promise">
          <SectionTitle eyebrow={job ? "Why me" : "Why Woom"} title={job ? "What I bring to a team" : "What every client gets"} />
          <div className="grid gap-5 md:grid-cols-3">
            {promises.map((p, i) => (
              <Tilt key={p.t} className={i === 1 ? "md:-translate-y-3" : ""}>
                <div className="h-full rounded-[28px] border border-border bg-background p-7 shadow-soft">
                  <p className="text-brand text-[18px]">★★★★★</p>
                  <p className="mt-4 font-display text-[22px] font-extrabold">{p.t}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.d}</p>
                </div>
              </Tilt>
            ))}
          </div>
        </Section>

        <Section id="faq">
          <SectionTitle eyebrow="FAQ" title={job ? "Questions about my experience" : "Questions brands ask me"} />
          <div className="grid gap-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-[22px] border border-border p-5 open:bg-muted">
                <summary className="cursor-pointer list-none font-display text-[19px] font-extrabold marker:hidden">
                  <span className="grid grid-cols-[minmax(0,1fr)_auto] gap-4">{f.q}<span className="text-brand group-open:rotate-45 transition-transform">+</span></span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section id="contact">
          <ContactSection variant={variant} />
        </Section>
      </main>
      <SiteFooter variant={variant} />
    </>
  );
}

function ServiceStory({ variant, img, alt, to, title, text }: { variant: PortfolioVariant; img: string; alt: string; to: ClientServicePath; title: string; text: string }) {
  return (
    <Reveal>
      <article className="h-full overflow-hidden rounded-[28px] border border-border bg-background shadow-soft">
        <img src={img} alt={alt} loading="lazy" width={1536} height={960} className="aspect-[16/9] w-full object-cover" />
        <div className="p-6 md:p-8">
          <h3 className="text-[26px] font-extrabold leading-tight">{title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{text}</p>
          <Link to={portfolioServicePath(variant, to)} className="mt-5 inline-flex items-center gap-1 font-semibold text-brand">Explore {title.split(" ")[0]?.toLowerCase()} <ArrowRight size={15} className="text-pink" /></Link>
        </div>
      </article>
    </Reveal>
  );
}
