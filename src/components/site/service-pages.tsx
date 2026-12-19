import { ServicePage } from "@/components/site/service-page";
import { Section, SectionTitle, Chip } from "@/components/site/layout";
import { GrowthChart, BarList } from "@/components/site/charts";
import { CountUp, Tilt } from "@/components/site/motion";
import { IMG } from "@/lib/images";
import { CAMPAIGNS, GROWTH, META_TOTALS, SEO_SITES, SEO_TOTALS, compact, formatInr } from "@/lib/site-data";
import type { PortfolioVariant } from "@/lib/portfolio";

type VariantProps = { variant?: PortfolioVariant };

export function PaidAdsPage({ variant = "client" }: VariantProps) {
  return (
    <ServicePage
      variant={variant}
      path="/paid-ads"
      eyebrow="Paid Ads"
      title="Meta, Google & LinkedIn ads that"
      accent="scale reach"
      intro="I plan, launch and optimise paid campaigns that put your brand in front of the right people at the lowest sensible cost. Every campaign is built around one clear goal, tested in small steps and tuned every week."
      heroImg={IMG.adsDashboard}
      heroAlt="Laptop with an ad performance dashboard beside a phone showing an ad"
      offers={[
        { title: "Meta Ads (Facebook & Instagram)", text: "Awareness, reach, traffic, lead and sales campaigns, including Advantage+ setups, carousels, reels ads and retargeting of people who already engaged." },
        { title: "Google Ads", text: "Search campaigns built on buying-intent keywords, Performance Max across search, YouTube and display, negative keyword hygiene and ad extensions." },
        { title: "LinkedIn Ads", text: "B2B campaigns that target by job title, seniority, industry and company size, with lead-gen forms and sponsored content for decision-makers." },
        { title: "Audience strategy", text: "Interest and behaviour research, lookalike and custom audiences, and country-by-country testing for brands going global." },
        { title: "Creative testing", text: "Several hooks, formats and messages tested side by side, so budget flows to the ad people actually respond to." },
        { title: "Tracking that works", text: "Meta Pixel and Conversions API, Google Ads conversion tags and clean UTM links, so every result can be traced to a campaign." },
      ]}
      results={
        <>
          <SectionTitle eyebrow="Meta Ads results" title="Real campaigns, real numbers" meta="3 ad accounts · 7 awareness campaigns" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: META_TOTALS.reach, f: (n: number) => Math.round(n).toLocaleString("en-IN"), l: "total people reached" },
              { v: META_TOTALS.impressions, f: (n: number) => Math.round(n).toLocaleString("en-IN"), l: "total impressions" },
              { v: META_TOTALS.spend, f: (n: number) => formatInr(n), l: "ad spend managed" },
              { v: META_TOTALS.bestCostPer1k, f: (n: number) => formatInr(n, 2), l: "best cost per 1,000 reached" },
            ].map((s) => (
              <Tilt key={s.l} className="rounded-[28px] border border-border p-6 shadow-soft">
                <p className="font-display text-[30px] font-extrabold text-brand"><CountUp value={s.v} format={s.f} /></p>
                <p className="mt-1 text-[14px] text-muted-foreground">{s.l}</p>
              </Tilt>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
            These were reach and brand awareness campaigns, so the goal was to show each brand to as many of the right people as possible for the lowest cost. "Cost per 1,000 reached" is what it cost to put the ad in front of 1,000 unique people. The average across all seven campaigns was {formatInr(META_TOTALS.avgCostPer1k, 2)}.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Global awareness brand: foreign reach</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">From 32,959 to 1,365,450 people as budget moved to the best-responding countries.</p>
              <GrowthChart className="mt-6" series={[{ label: "Cumulative reach", values: GROWTH.globalForeignReach, tone: "primary" }]} />
            </div>
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Research brand, India: reach vs impressions</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">2,993,067 people reached at ₹2.81 per 1,000 — the most efficient campaign of the seven.</p>
              <GrowthChart className="mt-6" series={[{ label: "Reach", values: GROWTH.researchIndiaReach, tone: "primary" }, { label: "Impressions", values: GROWTH.researchIndiaImpressions, tone: "orange" }]} />
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[28px] border border-border p-6 md:p-8">
              <h3 className="mb-6 text-[22px] font-extrabold">People reached per campaign</h3>
              <BarList items={CAMPAIGNS.map((c) => ({ label: c.name, sub: c.market, value: c.reach, ...(c.badge ? { badge: c.badge } : {}) }))} format={compact} />
            </div>
            <div className="overflow-x-auto rounded-[28px] border border-border p-6 md:p-8">
              <h3 className="mb-4 text-[22px] font-extrabold">Campaign breakdown</h3>
              <table className="w-full min-w-[520px] text-left text-[14px]">
                <thead className="text-[12px] text-muted-foreground"><tr><th className="py-2 font-semibold">Campaign</th><th className="font-semibold">Reach</th><th className="font-semibold">Impressions</th><th className="font-semibold">Spend</th><th className="font-semibold">Per 1,000</th></tr></thead>
                <tbody className="divide-y divide-border">
                  {CAMPAIGNS.map((c) => (
                    <tr key={c.name + c.market}>
                      <td className="py-3 pr-3"><span className="font-semibold">{c.name}</span><br /><span className="text-[12px] text-muted-foreground">{c.market}</span></td>
                      <td>{c.reach.toLocaleString("en-IN")}</td>
                      <td>{c.impressions.toLocaleString("en-IN")}</td>
                      <td>{formatInr(c.spend)}</td>
                      <td className="font-semibold">{formatInr(c.costPer1k, 2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      }
      process={[
        "Free audit of your current ad accounts, pixel setup and landing pages.",
        "Pick the right platform mix: Meta for demand creation, Google for search intent, LinkedIn for B2B decision-makers.",
        "Build audiences, write copy and design 3–5 creative variations per ad set.",
        "Launch with a test budget, then scale winners and switch off losers every week.",
        "Weekly plain-language report: spend, reach, results and next actions.",
      ]}
      tools={["Meta Ads Manager", "Meta Business Suite", "Google Ads", "Performance Max", "LinkedIn Campaign Manager", "Google Keyword Planner", "Meta Pixel & Conversions API", "Hotjar", "Canva", "CapCut"]}
      faq={[
        { q: "What budget do I need to start?", a: "You can test meaningfully from around ₹10,000–₹15,000 a month on Meta. One research brand campaign reached nearly 3 million people on ₹8,396. Google and LinkedIn usually need a little more because clicks cost more." },
        { q: "Do you also run lead and sales campaigns?", a: "Yes. The results shown here are awareness campaigns, but the same process applies to lead forms, website conversions and e-commerce sales, with tracking set up first." },
        { q: "Who pays the ad platforms?", a: "You do, directly, from your own ad account. My fee is separate, so you always see exactly what was spent on media." },
      ]}
    />
  );
}

export function SeoPage({ variant = "client" }: VariantProps) {
  return (
    <ServicePage
      variant={variant}
      path="/seo"
      eyebrow="SEO"
      title="SEO that gets you to"
      accent="page one"
      intro="Search traffic is the customer who is already looking for you. I make sure Google — and the AI answers built on top of it — can find, understand and trust your website, so you show up when it matters."
      heroImg={IMG.seoSearch}
      heroAlt="Monitor showing search results and a rising ranking graph"
      offers={[
        { title: "SEO audit", text: "A full health check of crawling, indexing, speed, mobile usability, content gaps and backlinks, with a priority list of fixes." },
        { title: "Keyword research", text: "Search terms mapped to each page by intent and difficulty, using Semrush, Moz and Google Keyword Planner." },
        { title: "On-page SEO", text: "Titles, descriptions, headings, content, images and internal linking optimised so every page targets the right searches." },
        { title: "Technical SEO", text: "Core Web Vitals, page speed, sitemaps, structured data, canonical tags and fixing errors Google reports in Search Console." },
        { title: "Off-page & link building", text: "Earning quality backlinks through outreach, digital PR, directories and partnerships — no spammy link farms." },
        { title: "Local SEO & AI search", text: "Google Business Profile, local citations and reviews, plus clear, structured answers that AI search tools can quote." },
      ]}
      results={
        <>
          <SectionTitle eyebrow="Google Search Console" title="Rankings that moved" meta="3 sites · client names kept private" />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { v: 8.7, f: (n: number) => n.toFixed(1), l: "average position, academic publishing site (page 1)" },
              { v: SEO_TOTALS.impressions, f: (n: number) => Math.round(n).toLocaleString("en-IN"), l: "search impressions across 3 sites" },
              { v: SEO_TOTALS.pageSpeedGain, f: (n: number) => "+" + n.toFixed(1), l: "page speed improvement on a publication site" },
            ].map((s) => (
              <Tilt key={s.l} className="rounded-[28px] border border-border p-6 shadow-soft">
                <p className="font-display text-[34px] font-extrabold text-brand"><CountUp value={s.v} format={s.f} /></p>
                <p className="mt-1 text-[14px] text-muted-foreground">{s.l}</p>
              </Tilt>
            ))}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Search impressions per site</h3>
              <p className="mt-2 mb-6 text-[14px] text-muted-foreground">How often each site appeared in Google results.</p>
              <BarList items={SEO_SITES.map((s) => ({ label: s.label, sub: s.period, value: s.impressions }))} format={(n) => n.toLocaleString("en-IN")} />
            </div>
            <div className="rounded-[28px] border border-border p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Average Google position</h3>
              <p className="mt-2 mb-6 text-[14px] text-muted-foreground">Lower is better. Positions 1–10 are page one.</p>
              <div className="space-y-5">
                {SEO_SITES.map((s) => (
                  <div key={s.label}>
                    <div className="mb-1.5 grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-[14px]">
                      <p className="truncate font-semibold">{s.label}</p>
                      <p className="font-display font-extrabold">#{s.position}</p>
                    </div>
                    <div className="relative h-3 rounded-full bg-muted">
                      <div className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-primary/15" />
                      <span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-brand shadow-cta" style={{ left: `${(s.position / 30) * 100}%` }} />
                    </div>
                    <p className="mt-1 text-[12px] text-muted-foreground">{s.clicks} clicks · {s.ctr}% click-through rate · {s.period}</p>
                  </div>
                ))}
                <p className="text-[12px] text-muted-foreground">Shaded zone = page one (positions 1–10).</p>
              </div>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
            These are early-stage results on niche academic sites, where search volume is small but every visitor is highly qualified. Reaching page one is the hard part: once a page ranks in the top ten, clicks grow as content and links compound month after month.
          </p>
        </>
      }
      process={[
        "Audit the site in Search Console, Semrush and Moz and list every issue by impact.",
        "Fix technical problems first: speed, indexing, mobile and structured data.",
        "Map keywords to pages and rewrite titles, headings and content.",
        "Build internal links and earn quality backlinks every month.",
        "Monthly ranking and traffic report with the next content priorities.",
      ]}
      tools={["Google Search Console", "Semrush", "Moz", "Google Keyword Planner", "Hotjar", "PageSpeed Insights", "Google Business Profile", "Schema markup"]}
      faq={[
        { q: "Can you guarantee rank #1?", a: "No honest SEO can guarantee a position, because Google decides. What I can promise is a clear plan, steady work and transparent reporting — which is how one site reached page one in two months." },
        { q: "Is SEO still worth it with AI search?", a: "More than ever. AI answers pull from well-structured, trustworthy pages that already rank. Good SEO is what gets you quoted." },
        { q: "Do you write content too?", a: "Yes, blog posts, service pages and FAQs written for both readers and search engines." },
      ]}
    />
  );
}

export function SocialMediaPage({ variant = "client" }: VariantProps) {
  return (
    <ServicePage
      variant={variant}
      path="/social-media"
      eyebrow="Social Media"
      title="Posts and videos people"
      accent="stop scrolling for"
      intro="I run your Instagram and Facebook like a media brand: a clear content plan, designs that explain one idea fast, and short videos built to hook in the first second."
      heroImg={IMG.socialShoot}
      heroAlt="Phone on a tripod with a ring light filming a product flat lay"
      offers={[
        { title: "Post & carousel design", text: "On-brand Instagram and Facebook posts and swipeable carousels designed in Canva and Adobe Express." },
        { title: "Reels & short video", text: "Scripted reels with strong hooks, captions and trending audio, edited in CapCut for Instagram, Facebook and YouTube Shorts." },
        { title: "AI-assisted video creation", text: "AI tools for scripts, voiceovers, b-roll and quick variations, so you get more videos without a full production crew." },
        { title: "Content calendar", text: "A monthly plan mixing education, proof, behind-the-scenes and offers, so you never post just to post." },
        { title: "Captions & hashtags", text: "Copy that sounds like your brand, with keyword-rich captions that also help social search." },
        { title: "Boosting & ads", text: "Turning the best organic posts into paid ads, so proven content reaches far more people." },
      ]}
      results={
        <>
          <SectionTitle eyebrow="Content results" title="One carousel, 7.2M impressions" meta="Education brand" />
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div className="grid gap-4">
              {[
                { v: 1674463, l: "people reached by one carousel campaign" },
                { v: 7267795, l: "impressions — each person saw it about 4 times" },
              ].map((s) => (
                <Tilt key={s.l} className="rounded-[28px] border border-border p-6 shadow-soft">
                  <p className="font-display text-[32px] font-extrabold text-brand"><CountUp value={s.v} format={(n) => Math.round(n).toLocaleString("en-IN")} /></p>
                  <p className="mt-1 text-[14px] text-muted-foreground">{s.l}</p>
                </Tilt>
              ))}
              <div className="rounded-[28px] bg-brand p-6 text-primary-foreground">
                <p className="font-display text-[22px] font-extrabold">Marked "High performing" by Meta</p>
                <p className="mt-1 text-[14px] opacity-90">Meta flags campaigns that beat similar ads. Carousels earn this by getting swipes and saves.</p>
              </div>
            </div>
            <div className="rounded-[28px] border border-border bg-muted p-6 md:p-8">
              <h3 className="text-[22px] font-extrabold">Education brand carousel: reach growth</h3>
              <p className="mt-2 text-[14px] text-muted-foreground">It reached 1.4M people fast, then kept adding new people at every stage.</p>
              <GrowthChart className="mt-6" series={[{ label: "Cumulative reach", values: GROWTH.educationCarouselReach, tone: "primary" }]} />
            </div>
          </div>
        </>
      }
      middle={
        <Section>
          <div className="grid gap-6 md:grid-cols-2">
            <figure className="overflow-hidden rounded-[28px] border border-border">
              <img src={IMG.videoEdit} alt="Video editing timeline with vertical reel clips" loading="lazy" width={1536} height={960} className="aspect-[16/10] w-full object-cover" />
              <figcaption className="p-6"><p className="font-display text-[20px] font-extrabold">Video, edited for the feed</p><p className="mt-1 text-[14px] text-muted-foreground">Vertical first, captions on, hook in the first second.</p></figcaption>
            </figure>
            <figure className="overflow-hidden rounded-[28px] border border-border">
              <img src={IMG.heroCreator} alt="Creator filming a vertical video on a city street" loading="lazy" width={1104} height={1472} className="aspect-[16/10] w-full object-cover object-top" />
              <figcaption className="p-6"><p className="font-display text-[20px] font-extrabold">Creator-style content</p><p className="mt-1 text-[14px] text-muted-foreground">Native, talk-to-camera videos that feel like the feed, not an ad.</p></figcaption>
            </figure>
          </div>
        </Section>
      }
      process={[
        "Review your profile, competitors and what your audience already engages with.",
        "Agree on content pillars, tone and a monthly calendar.",
        "Design posts and produce reels in batches for approval.",
        "Publish, reply to comments and boost the best performers.",
        "Monthly report on reach, engagement and follower growth.",
      ]}
      tools={["Canva", "Adobe Express", "CapCut", "Meta Business Suite", "AI video & voice tools", "Instagram Insights"]}
      faq={[
        { q: "How many posts a month?", a: "Most brands do well with 12–16 posts and 4–8 reels a month. Consistency beats volume." },
        { q: "Do I need to be on camera?", a: "Not necessarily. On-camera videos work well, but AI-assisted video, product shots and creator-style content are all options." },
        { q: "Which platforms do you handle?", a: "Instagram and Facebook primarily, with videos repurposed for YouTube Shorts and LinkedIn where it fits." },
      ]}
    />
  );
}

const PLATFORMS = [
  { name: "WordPress", best: "Content, service & publishing sites", why: "WordPress powers a huge share of the web because it makes publishing easy. Your team can add pages, blogs and offers without a developer, and plugins add SEO, forms and even WooCommerce stores. It's the right choice when content and SEO are your main growth engines." },
  { name: "Shopify", best: "Online stores & D2C brands", why: "Shopify is built for selling. Secure checkout, UPI and card payments, inventory, shipping, discounts and abandoned-cart emails work out of the box, and it handles traffic spikes from ad campaigns without crashing. You focus on products and marketing, not server maintenance." },
  { name: "Custom code", best: "Unique products & web apps", why: "When a template can't do what you need — custom dashboards, real-time features, unusual integrations — I build from scratch with React on the front end and Python on the back end, with MongoDB or PostgreSQL for data. Total control, top speed, no plugin bloat." },
];

export function WebDevelopmentPage({ variant = "client" }: VariantProps) {
  return (
    <ServicePage
      variant={variant}
      path="/web-development"
      eyebrow="Web Development"
      title="Websites built to"
      accent="convert traffic"
      intro="Ads and SEO bring people in; your website decides whether they stay. I build fast, mobile-first sites that load quickly, rank well and turn visitors into enquiries and sales."
      heroImg={IMG.webdevCode}
      heroAlt="Code editor next to a laptop previewing a website"
      offers={[
        { title: "Business & service websites", text: "Clear, fast sites that explain what you do and make it easy to get in touch." },
        { title: "E-commerce stores", text: "Shopify or WooCommerce stores with product pages, payments and shipping set up properly." },
        { title: "Landing pages", text: "Single-purpose pages for ad campaigns, designed around one action and tested for conversion." },
        { title: "Custom web apps", text: "Bespoke features and tools built with React and a Python backend when off-the-shelf won't do." },
        { title: "Speed & SEO built in", text: "Optimised images, clean code, structured data and Core Web Vitals checked before launch." },
        { title: "Tracking ready", text: "Meta Pixel, Google Ads tags and Search Console connected on day one, so marketing can be measured." },
      ]}
      results={
        <>
          <SectionTitle eyebrow="Choosing a platform" title="Why WordPress, Shopify or custom?" />
          <div className="grid gap-5 lg:grid-cols-3">
            {PLATFORMS.map((p) => (
              <Tilt key={p.name} className="h-full">
                <div className="h-full rounded-[28px] border border-border bg-background p-7 shadow-soft">
                  <p className="font-display text-[28px] font-extrabold text-brand">{p.name}</p>
                  <p className="mt-1 text-[13px] font-semibold text-foreground">Best for: {p.best}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{p.why}</p>
                </div>
              </Tilt>
            ))}
          </div>
        </>
      }
      middle={
        <Section>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <img src={IMG.ecommerce} alt="Tablet showing an online store beside packed shipping boxes" loading="lazy" width={1536} height={960} className="aspect-[16/10] w-full rounded-[28px] object-cover shadow-brand" />
            <div>
              <SectionTitle eyebrow="Projects" title="Recent builds" />
              <div className="space-y-4">
                <a href="https://www.setusync.space" target="_blank" rel="noreferrer" className="block rounded-[22px] border border-border p-5 hover:bg-muted">
                  <p className="font-display text-[20px] font-extrabold">Setu ↗</p>
                  <p className="mt-1 text-[14px] text-muted-foreground">Instant, secure file sharing and real-time collaboration across devices.</p>
                  <div className="mt-3 flex flex-wrap gap-2"><Chip>React</Chip><Chip>Python</Chip><Chip>Real-time</Chip></div>
                </a>
                <a href="https://vrspublication.com" target="_blank" rel="noreferrer" className="block rounded-[22px] border border-border p-5 hover:bg-muted">
                  <p className="font-display text-[20px] font-extrabold">Visionary Research Solutions LLP ↗</p>
                  <p className="mt-1 text-[14px] text-muted-foreground">Publication support website with on-page, off-page and technical SEO, internal linking and page speed improved by 4.5.</p>
                  <div className="mt-3 flex flex-wrap gap-2"><Chip>WordPress</Chip><Chip>Technical SEO</Chip><Chip>Speed</Chip></div>
                </a>
              </div>
            </div>
          </div>
        </Section>
      }
      process={[
        "Discovery: goals, pages, content and the platform that fits.",
        "Wireframes and design in your brand style.",
        "Build, connect payments, forms and tracking.",
        "Speed, SEO and mobile testing before launch.",
        "Launch, training for your team and ongoing support.",
      ]}
      tools={["WordPress", "WooCommerce", "Shopify", "React", "Python", "MongoDB", "PostgreSQL", "Google Search Console", "PageSpeed Insights"]}
      faq={[
        { q: "Which platform should I pick?", a: "Selling products? Shopify. Publishing content or running a service business? WordPress. Need something unique? Custom code. I'll recommend one honestly in the free audit." },
        { q: "Can I edit the site myself?", a: "Yes. WordPress and Shopify sites come with a short walkthrough so your team can update content without me." },
        { q: "Do you redesign existing sites?", a: "Yes, including moving to a faster platform while keeping your Google rankings safe with proper redirects." },
      ]}
    />
  );
}
