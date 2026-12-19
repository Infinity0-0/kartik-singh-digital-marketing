import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Linkedin, Mail } from "lucide-react";
import { CONTACT } from "@/lib/site-data";
import { auditSchema, BUDGETS, buildAuditMailto, type AuditInput } from "@/lib/audit-form";
import type { PortfolioVariant } from "@/lib/portfolio";

const field = "w-full rounded-full border border-border bg-muted px-5 h-12 text-[15px] text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-3 focus:ring-ring/30";

export function ContactSection({ variant = "client" }: { variant?: PortfolioVariant }) {
  const [errors, setErrors] = useState<Partial<Record<keyof AuditInput, string>>>({});
  const [sent, setSent] = useState<string | null>(null);
  const job = variant === "job";

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = auditSchema.safeParse(Object.fromEntries(fd.entries()));
    if (!parsed.success) {
      const errs: Partial<Record<keyof AuditInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof AuditInput;
        errs[k] ??= issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    const href = buildAuditMailto(CONTACT.email, parsed.data);
    setSent(href);
    window.location.href = href;
  };

  const rows = [
    { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { label: "Instagram", value: CONTACT.instagramLabel, href: CONTACT.instagram },
    { label: "LinkedIn", value: CONTACT.linkedinLabel, href: CONTACT.linkedin },
    { label: "GitHub", value: CONTACT.githubLabel, href: CONTACT.github },
  ];

  return (
    <div className="grid overflow-hidden rounded-[28px] border border-border shadow-brand lg:grid-cols-[1fr_1.15fr]">
      <div className="bg-ink p-8 text-ink-foreground md:p-12">
        <h2 className="text-[40px] font-extrabold leading-[1.02] md:text-[52px]">
          {job ? <>Let's talk <br />about <span className="text-brand">growth</span></> : <>Let's grow <br />your <span className="text-brand">brand</span></>}
        </h2>
        <p className="mt-5 text-[17px] opacity-75">{job ? "Digital marketing roles, projects and collaborations" : "Book a free 20-min audit call"}</p>
        <ul className="mt-10">
          {rows.map((r) => (
            <li key={r.label} className="border-b border-ink-foreground/15 last:border-0">
              <a href={r.href} target={r.label === "Email" ? undefined : "_blank"} rel="noreferrer" className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 py-4 text-[15px]">
                <span className="font-semibold">{r.label}</span>
                <span className="flex min-w-0 items-center justify-end gap-1 opacity-75 hover:opacity-100">
                  <span className="truncate">{r.value}</span> <ArrowUpRight size={14} className="shrink-0" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-background p-8 md:p-12">
        {job ? (
          <div className="flex h-full flex-col justify-center">
            <p className="eyebrow">Contact</p>
            <h3 className="mt-3 text-[32px] font-extrabold leading-tight">Have a role or project in mind?</h3>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted-foreground">Email me with the role, team and goals you have in mind, or connect on LinkedIn. I’ll be glad to walk you through the campaigns, rankings and projects shown here.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT.email}?subject=Digital%20marketing%20opportunity%20for%20Kartik`} className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-[15px] font-semibold text-primary-foreground shadow-cta"><Mail size={17} /> Email Kartik</a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 text-[15px] font-semibold hover:bg-ink hover:text-ink-foreground"><Linkedin size={17} /> Connect on LinkedIn</a>
            </div>
            <p className="mt-5 break-all text-[14px] text-muted-foreground">{CONTACT.email}</p>
          </div>
        ) : sent ? (
          <div className="flex h-full flex-col justify-center" role="status">
            <CheckCircle2 className="text-primary" size={40} />
            <h3 className="mt-4 text-[30px] font-extrabold">Your email is ready to send</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Your mail app should have opened with your audit request filled in. Hit send there and I'll reply within one working day with a first look at your ads, SEO and socials.
            </p>
            <p className="mt-4 text-[14px] text-muted-foreground">
              Mail app didn't open? <a className="font-semibold text-primary underline" href={sent}>Try again</a> or write to{" "}
              <a className="font-semibold text-primary underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
            </p>
            <button type="button" onClick={() => setSent(null)} className="mt-8 inline-flex h-12 w-fit items-center rounded-full border border-border px-7 text-[15px] font-semibold hover:bg-ink hover:text-ink-foreground">
              Edit my request
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" error={errors.name}>
              <input name="name" autoComplete="name" placeholder="Your name" className={field} aria-invalid={!!errors.name} />
            </Field>
            <Field label="Email" error={errors.email}>
              <input name="email" type="email" autoComplete="email" placeholder="you@brand.com" className={field} aria-invalid={!!errors.email} />
            </Field>
            <Field label="Instagram / website">
              <input name="site" placeholder="@yourbrand or yourbrand.com" className={field} />
            </Field>
            <Field label="Budget">
              <select name="budget" defaultValue={BUDGETS[2]} className={field + " appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22><path d=%22M6 9l6 6 6-6%22 fill=%22none%22 stroke=%22gray%22 stroke-width=%222%22/></svg>')] bg-position-[right_1.25rem_center] bg-no-repeat"}>
                {BUDGETS.map((b) => <option key={b}>{b}</option>)}
              </select>
            </Field>
            <Field label="Message" error={errors.message} className="sm:col-span-2">
              <textarea name="message" rows={5} placeholder="Tell me about your brand and where you want it in 6 months…" className={field + " h-auto rounded-[22px] py-4"} aria-invalid={!!errors.message} />
            </Field>
            <div className="sm:col-span-2">
              <button type="submit" className="inline-flex h-12 items-center rounded-full bg-brand px-7 text-[15px] font-semibold text-primary-foreground shadow-cta">
                Get my free audit →
              </button>
              <p className="mt-3 text-[13px] text-muted-foreground">Opens your email app with everything filled in. No spam, ever.</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, error, children, className }: { label: string; error?: string | undefined; children: React.ReactNode; className?: string }) {
  return (
    <label className={"block " + (className ?? "")}>
      <span className="mb-2 block text-[13px] font-semibold text-foreground">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-[13px] text-destructive">{error}</span>}
    </label>
  );
}
