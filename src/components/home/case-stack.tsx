import { Link } from "@tanstack/react-router";
import { IMG } from "@/lib/images";
import { portfolioServicePath, type ClientServicePath, type PortfolioVariant } from "@/lib/portfolio";

const CASES: {
  tag: string;
  a: string;
  b: string;
  rest: string;
  img: string;
  alt: string;
  problem: string;
  strategy: string;
  result: string;
  to: ClientServicePath;
}[] = [
  {
    tag: "Research publishing brand",
    a: "0", b: "3M", rest: "people reached in India",
    img: IMG.researchBooks, alt: "Academic journals beside a laptop",
    problem: "A research brand needed researchers across India to know its name before they chose where to publish.",
    strategy: "A broad awareness campaign on Meta with tight interest groups for scholars and faculty, refreshed creatives every stage.",
    result: "2,993,067 people reached and 3,748,592 impressions at just ₹2.81 per 1,000 people reached.",
    to: "/paid-ads",
  },
  {
    tag: "Education brand",
    a: "7.2M", b: "", rest: "impressions from one carousel",
    img: IMG.studentPhone, alt: "Student scrolling a carousel post on a phone",
    problem: "An education brand wanted students to see its programs again and again, not just once.",
    strategy: "Swipeable carousel ads with one benefit per card, built for frequency and saves.",
    result: "1,674,463 people reached, 7,267,795 impressions, and Meta marked it a high performing campaign.",
    to: "/social-media",
  },
  {
    tag: "Global awareness brand",
    a: "33K", b: "1.37M", rest: "foreign reach",
    img: IMG.globalCity, alt: "City skyline with glowing billboards at dusk",
    problem: "A brand launching outside India started from almost zero reach in foreign markets.",
    strategy: "Country-by-country audience testing, then budget moved to the markets that responded cheapest.",
    result: "Reach grew from 32,959 to 1,365,450 at ₹11.32 per 1,000 people reached.",
    to: "/paid-ads",
  },
  {
    tag: "Academic publishing site",
    a: "Page 1", b: "", rest: "on Google in two months",
    img: IMG.seoSearch, alt: "Search results and a rising ranking graph on a monitor",
    problem: "A publishing website was invisible for the searches its researchers actually type.",
    strategy: "Keyword mapping, on-page fixes, internal linking, technical cleanup and a page speed boost of 4.5.",
    result: "Average position 8.7, 3,680 impressions and a 2.9% click-through rate in two months.",
    to: "/seo",
  },
];

export function CaseStack({ variant = "client" }: { variant?: PortfolioVariant }) {
  return (
    <div className="relative">
      {CASES.map((c, i) => (
        <article
          key={c.tag}
          className="sticky mb-8 grid gap-6 rounded-[28px] border border-border bg-background p-3 shadow-brand md:grid-cols-[0.9fr_1.1fr] md:p-3"
          style={{ top: `${96 + i * 22}px` }}
        >
          <img src={c.img} alt={c.alt} loading="lazy" width={c.to === "/seo" ? 1536 : 1104} height={c.to === "/seo" ? 960 : 1472} className="h-56 w-full rounded-[22px] object-cover md:h-[400px]" />
          <div className="px-3 pb-5 md:px-6 md:py-6">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary-foreground">{c.tag}</span>
              <span className="text-[14px] text-muted-foreground"><b className="text-foreground">0{i + 1}</b> / 04</span>
            </div>
            <h3 className="mt-5 text-[32px] font-extrabold leading-[1.02] md:text-[42px]">
              <span className="text-primary">{c.a}</span>
              {c.b && <span className="text-pink"> → </span>}
              {c.b && <span className="text-orange">{c.b}</span>} {c.rest}
            </h3>
            <dl className="mt-6 divide-y divide-border border-y border-border text-[15px]">
              {[["Problem", c.problem], ["Strategy", c.strategy], ["Result", c.result]].map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[110px_1fr]">
                  <dt className="text-[13px] font-semibold text-muted-foreground">{k}</dt>
                  <dd className="text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
            <Link to={portfolioServicePath(variant, c.to)} className="mt-6 inline-block font-semibold text-brand">See the full breakdown →</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
