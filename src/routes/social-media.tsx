import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/site/service-page";
import { SocialMediaPage } from "@/components/site/service-pages";

export const Route = createFileRoute("/social-media")({
  head: () => serviceHead("Social Media Posts & Video Creation — Kartik Singh, Woom", "Instagram and Facebook post design, carousels, reels and AI-assisted video creation. One carousel reached 1.67M people with 7.27M impressions.", "/social-media"),
  component: () => <SocialMediaPage variant="client" />,
});
