import { z } from "zod";

export const BUDGETS = ["Under ₹25k / month", "₹25k – ₹50k / month", "₹50k – ₹1.5L / month", "₹1.5L+ / month", "Not sure yet"] as const;

export const auditSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  email: z.string().trim().email("Please add a valid email").max(255),
  site: z.string().trim().max(200),
  budget: z.string().max(40),
  message: z.string().trim().min(1, "Tell me a little about your brand").max(1500),
});
export type AuditInput = z.infer<typeof auditSchema>;

export function buildAuditMailto(to: string, d: AuditInput) {
  const subject = `Free audit request — ${d.name}`;
  const body = [`Name: ${d.name}`, `Email: ${d.email}`, `Instagram / website: ${d.site || "—"}`, `Budget: ${d.budget}`, "", d.message].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
