import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/home-page";

const TITLE = "Kartik Singh — Founder of Woom | Digital Marketing Portfolio";
const DESC = "Kartik Singh, Founder & Owner of Woom: Meta, Google & LinkedIn ads, SEO, social media content and WordPress, Shopify and custom websites. 8.7M+ people reached.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: () => <HomePage variant="client" />,
});
