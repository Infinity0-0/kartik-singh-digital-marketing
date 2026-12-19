import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/site/service-page";
import { SeoPage } from "@/components/site/service-pages";

export const Route = createFileRoute("/job/seo")({
  head: () => serviceHead("SEO Experience: On-page, Technical & Local — Kartik Singh", "On-page, off-page, technical and local SEO experience, with a page-one average position of 8.7 in two months and page speed improved by 4.5.", "/job/seo"),
  component: () => <SeoPage variant="job" />,
});
