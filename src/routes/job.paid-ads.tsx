import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/site/service-page";
import { PaidAdsPage } from "@/components/site/service-pages";

export const Route = createFileRoute("/job/paid-ads")({
  head: () => serviceHead("Meta, Google & LinkedIn Ads — Kartik Singh, Digital Marketer", "Hands-on paid media experience: 8.7M people reached, 20.1M impressions and ₹1L+ Meta ad spend managed at ₹12.08 per 1,000 reached.", "/job/paid-ads"),
  component: () => <PaidAdsPage variant="job" />,
});
