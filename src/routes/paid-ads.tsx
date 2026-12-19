import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/site/service-page";
import { PaidAdsPage } from "@/components/site/service-pages";

export const Route = createFileRoute("/paid-ads")({
  head: () => serviceHead("Meta, Google & LinkedIn Ads — Kartik Singh, Woom", "Performance ads on Meta, Google and LinkedIn. 8.7M people reached, 20.1M impressions and ₹1L+ ad spend managed at ₹12.08 per 1,000 reached.", "/paid-ads"),
  component: () => <PaidAdsPage variant="client" />,
});
