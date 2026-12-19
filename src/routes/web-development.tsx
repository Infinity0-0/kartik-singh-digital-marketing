import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/site/service-page";
import { WebDevelopmentPage } from "@/components/site/service-pages";

export const Route = createFileRoute("/web-development")({
  head: () => serviceHead("Web Development: Custom, WordPress & Shopify — Kartik Singh, Woom", "Fast, SEO-ready websites: custom-coded with React and Python, WordPress for content sites and Shopify for e-commerce stores.", "/web-development"),
  component: () => <WebDevelopmentPage variant="client" />,
});
