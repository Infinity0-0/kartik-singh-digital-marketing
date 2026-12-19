import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/home-page";

const TITLE = "Kartik Singh — Digital Marketer | Performance Marketing & SEO";
const DESC = "Digital marketing portfolio of Kartik Singh: hands-on Meta, Google and LinkedIn ads, SEO, social content and web development experience, with 8.7M+ people reached.";

export const Route = createFileRoute("/job/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/job" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/job" }],
  }),
  component: () => <HomePage variant="job" />,
});
