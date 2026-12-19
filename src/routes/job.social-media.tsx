import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/site/service-page";
import { SocialMediaPage } from "@/components/site/service-pages";

export const Route = createFileRoute("/job/social-media")({
  head: () => serviceHead("Social Media Content & Video — Kartik Singh, Digital Marketer", "Instagram and Facebook post design, carousels, reels and AI-assisted video creation. One carousel reached 1.67M people with 7.27M impressions.", "/job/social-media"),
  component: () => <SocialMediaPage variant="job" />,
});
