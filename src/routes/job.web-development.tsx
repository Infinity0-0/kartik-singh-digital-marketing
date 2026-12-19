import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/site/service-page";
import { WebDevelopmentPage } from "@/components/site/service-pages";

export const Route = createFileRoute("/job/web-development")({
  head: () => serviceHead("Web Development Experience — Kartik Singh, Digital Marketer", "Fast, SEO-ready websites built with React and Python, WordPress for content sites and Shopify for e-commerce stores.", "/job/web-development"),
  component: () => <WebDevelopmentPage variant="job" />,
});
