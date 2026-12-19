import { useId } from "react";
import { useInView } from "./motion";
import { compact } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type Series = { label: string; values: readonly number[]; tone: "primary" | "orange" };

/** Animated cumulative growth chart. X-axis shows stages, not dates. */
export function GrowthChart({ series, height = 280, className, caption }: { series: Series[]; height?: number; className?: string; caption?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const id = useId().replace(/:/g, "");
  const W = 800;
  const H = height;
  const pad = { l: 56, r: 16, t: 16, b: 36 };
  const max = Math.max(...series.flatMap((s) => s.values)) * 1.08;
  const len = Math.max(...series.map((s) => s.values.length));
  const x = (i: number) => pad.l + (i / (len - 1)) * (W - pad.l - pad.r);
  const y = (v: number) => H - pad.b - (v / max) * (H - pad.t - pad.b);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);
  return (
    <div ref={ref} className={cn("w-full", className)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={caption ?? series.map((s) => `${s.label}: grew from ${compact(s.values[0] ?? 0)} to ${compact(s.values[s.values.length - 1] ?? 0)}`).join(". ")}>
        <defs>
          <linearGradient id={`g-${id}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--primary)" />
            <stop offset="0.55" stopColor="var(--pink)" />
            <stop offset="1" stopColor="var(--orange)" />
          </linearGradient>
          <linearGradient id={`a-${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--pink)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--pink)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="var(--border)" strokeDasharray="4 6" />
            <text x={pad.l - 10} y={y(t) + 4} textAnchor="end" fontSize="12" fill="var(--muted-foreground)">{compact(t)}</text>
          </g>
        ))}
        {Array.from({ length: len }).map((_, i) => (
          <text key={i} x={x(i)} y={H - 12} textAnchor="middle" fontSize="11" fill="var(--muted-foreground)">
            {i === 0 ? "Start" : i === len - 1 ? "Final" : `S${i + 1}`}
          </text>
        ))}
        {series.map((s, si) => {
          const pts = s.values.map((v, i) => `${x(i)},${y(v)}`);
          const d = "M" + pts.join(" L");
          const area = `${d} L${x(s.values.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
          const last = s.values[s.values.length - 1] ?? 0;
          return (
            <g key={s.label}>
              {si === 0 && <path d={area} fill={`url(#a-${id})`} style={{ opacity: inView ? 1 : 0, transition: "opacity 1.2s ease 0.6s" }} />}
              <path
                d={d}
                fill="none"
                stroke={s.tone === "primary" ? `url(#g-${id})` : "var(--orange)"}
                strokeWidth={si === 0 ? 4 : 2.5}
                strokeDasharray={si === 0 ? "1" : "1"}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                style={{ strokeDasharray: si === 0 ? 1 : "0.012 0.012", strokeDashoffset: inView ? 0 : 1, transition: "stroke-dashoffset 1.8s cubic-bezier(.2,.7,.2,1)" }}
              />
              <circle cx={x(s.values.length - 1)} cy={y(last)} r="6" fill="var(--orange)" stroke="var(--background)" strokeWidth="3" style={{ opacity: inView ? 1 : 0, transition: "opacity .4s ease 1.7s" }} />
            </g>
          );
        })}
      </svg>
      <div className="mt-3 flex flex-wrap gap-4 text-[13px] text-muted-foreground">
        {series.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-2">
            <span className={cn("h-2.5 w-6 rounded-full", s.tone === "primary" ? "bg-brand" : "bg-orange")} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Horizontal animated bars. */
export function BarList({ items, format }: { items: { label: string; sub?: string; value: number; badge?: string }[]; format: (n: number) => string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const max = Math.max(...items.map((i) => i.value));
  return (
    <div ref={ref} className="space-y-4">
      {items.map((it, i) => (
        <div key={it.label + (it.sub ?? "")}>
          <div className="mb-1.5 grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-[14px]">
            <p className="min-w-0 truncate font-semibold text-foreground">
              {it.label} {it.sub && <span className="font-normal text-muted-foreground">· {it.sub}</span>}
            </p>
            <p className="font-display font-extrabold text-foreground">{format(it.value)}</p>
          </div>
          <div className="h-3 rounded-full bg-muted">
            <div
              className="h-3 rounded-full bg-brand"
              style={{ width: inView ? `${(it.value / max) * 100}%` : "0%", transition: `width 1.2s cubic-bezier(.2,.7,.2,1) ${i * 90}ms` }}
            />
          </div>
          {it.badge && <p className="mt-1 text-[12px] font-medium text-primary">★ {it.badge}</p>}
        </div>
      ))}
    </div>
  );
}

/** Rising gradient columns, as in the results mockup. */
export function StepBars({ items }: { items: { value: string; label: string }[] }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className="grid grid-cols-2 gap-4 sm:flex sm:h-[300px] sm:items-end sm:gap-6">
      {items.map((it, i) => (
        <div key={it.label} className="flex flex-1 flex-col items-center justify-end">
          <p className="mb-2 font-display text-[22px] font-extrabold text-foreground sm:text-[26px]">{it.value}</p>
          <div
            className="w-full rounded-[14px] bg-linear-to-t from-primary via-pink to-orange shadow-brand"
            style={{ height: inView ? `${70 + i * 45}px` : "8px", transition: `height 1.1s cubic-bezier(.2,.7,.2,1) ${i * 120}ms` }}
          />
          <p className="mt-3 text-center text-[13px] text-muted-foreground">{it.label}</p>
        </div>
      ))}
    </div>
  );
}
