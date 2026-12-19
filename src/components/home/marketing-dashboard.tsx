import { BarChart3, TrendingUp } from "lucide-react";
import { CountUp, useInView, usePrefersReducedMotion } from "@/components/site/motion";
import { GROWTH, META_TOTALS, compact, formatInr } from "@/lib/site-data";

const VALUES = GROWTH.researchIndiaReach;
const WIDTH = 260;
const HEIGHT = 104;
const MAX = Math.max(...VALUES);
const POINTS = VALUES.map((value, index) => {
  const x = 5 + (index / (VALUES.length - 1)) * (WIDTH - 10);
  const y = HEIGHT - 7 - (value / MAX) * (HEIGHT - 18);
  return `${x},${y}`;
});
const LINE = `M${POINTS.join(" L")}`;
const AREA = `${LINE} L${WIDTH - 5},${HEIGHT} L5,${HEIGHT} Z`;
const BAR_VALUES = VALUES.slice(-5);

export function MarketingDashboard() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const reduced = usePrefersReducedMotion();
  const shown = inView || reduced;

  return (
    <div ref={ref} className="w-[258px] -rotate-3 rounded-[24px] border border-border bg-background p-4 text-left shadow-brand">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-brand text-primary-foreground"><BarChart3 size={15} /></span>
          <div>
            <p className="text-[12px] font-semibold">Meta Ads overview</p>
            <p className="text-[10px] text-muted-foreground">7 awareness campaigns</p>
          </div>
        </div>
        <TrendingUp size={16} className="text-primary" aria-hidden />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-[14px] bg-muted p-3">
          <p className="text-[10px] text-muted-foreground">Total reach</p>
          <p className="mt-1 font-display text-[23px] font-extrabold leading-none text-brand">
            <CountUp value={META_TOTALS.reach} format={compact} />
          </p>
        </div>
        <div className="rounded-[14px] bg-muted p-3">
          <p className="text-[10px] text-muted-foreground">Impressions</p>
          <p className="mt-1 font-display text-[23px] font-extrabold leading-none">
            <CountUp value={META_TOTALS.impressions} format={compact} />
          </p>
        </div>
      </div>

      <div className="mt-3 rounded-[16px] border border-border p-3">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-semibold">Research brand reach</span>
          <span className="text-muted-foreground">13 stages</span>
        </div>
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="mt-2 h-auto w-full"
          role="img"
          aria-label="Cumulative reach grew from 283,907 to 2,993,067 people across thirteen campaign stages"
        >
          <defs>
            <linearGradient id="hero-dashboard-line" x1="0" x2="1">
              <stop offset="0" stopColor="var(--primary)" />
              <stop offset="0.55" stopColor="var(--pink)" />
              <stop offset="1" stopColor="var(--orange)" />
            </linearGradient>
            <linearGradient id="hero-dashboard-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--pink)" stopOpacity="0.24" />
              <stop offset="1" stopColor="var(--pink)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="5" x2={WIDTH - 5} y1={HEIGHT * 0.33} y2={HEIGHT * 0.33} stroke="var(--border)" strokeDasharray="3 5" />
          <line x1="5" x2={WIDTH - 5} y1={HEIGHT * 0.66} y2={HEIGHT * 0.66} stroke="var(--border)" strokeDasharray="3 5" />
          <path d={AREA} fill="url(#hero-dashboard-area)" style={{ opacity: shown ? 1 : 0, transition: reduced ? "none" : "opacity 1s ease .5s" }} />
          <path
            d={LINE}
            fill="none"
            stroke="url(#hero-dashboard-line)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            style={{ strokeDasharray: 1, strokeDashoffset: shown ? 0 : 1, transition: reduced ? "none" : "stroke-dashoffset 1.8s cubic-bezier(.2,.7,.2,1)" }}
          />
        </svg>
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <p className="text-[10px] text-muted-foreground">Best cost / 1,000 reached</p>
          <p className="mt-1 font-display text-[21px] font-extrabold text-orange">{formatInr(META_TOTALS.bestCostPer1k, 2)}</p>
        </div>
        <div className="flex h-12 flex-1 items-end gap-1" aria-hidden>
          {BAR_VALUES.map((value, index) => (
            <span
              key={value}
              className="flex-1 rounded-t-[4px] bg-brand"
              style={{ height: shown ? `${Math.max(18, (value / MAX) * 100)}%` : "8%", transition: reduced ? "none" : `height .8s ease ${index * 90}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
