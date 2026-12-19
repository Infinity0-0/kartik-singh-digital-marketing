import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/site/service-page";
import { SeoPage } from "@/components/site/service-pages";

export const Route = createFileRoute("/seo")({
  head: () => serviceHead("SEO Services: On-page, Technical & Local — Kartik Singh, Woom", "On-page, off-page, technical and local SEO, keyword research and audits. Page 1 average position 8.7 in two months and page speed up 4.5.", "/seo"),
  component: () => <SeoPage variant="client" />,
});
