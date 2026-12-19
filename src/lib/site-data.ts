export const CONTACT = {
  email: "Sooryavanshikartik@zohomail.in",
  linkedin: "https://www.linkedin.com/in/kartik-singh-7b015b435",
  linkedinLabel: "/in/kartik-singh",
  instagram: "https://www.instagram.com/da_sunmoon",
  instagramLabel: "@da_sunmoon",
  github: "https://github.com/Infinity0-0",
  githubLabel: "Infinity0-0",
} as const;

/** Meta Ads — combined across 3 ad accounts, 7 reach/awareness campaigns. */
export const META_TOTALS = {
  reach: 8743251,
  impressions: 20122672,
  spend: 105585.65,
  avgCostPer1k: 12.08,
  bestCostPer1k: 2.81,
  accounts: 3,
  campaigns: 7,
} as const;

export type Campaign = {
  name: string;
  market: string;
  reach: number;
  impressions: number;
  spend: number;
  costPer1k: number;
  badge?: string;
};

export const CAMPAIGNS: Campaign[] = [
  { name: "Research brand", market: "India awareness", reach: 2993067, impressions: 3748592, spend: 8396.01, costPer1k: 2.81 },
  { name: "Research brand", market: "Foreign awareness", reach: 899020, impressions: 1307716, spend: 8334.16, costPer1k: 9.27 },
  { name: "Education brand", market: "India carousel", reach: 1674463, impressions: 7267795, spend: 28486.89, costPer1k: 17.01, badge: "Marked high performing by Meta" },
  { name: "Education brand", market: "Foreign carousel", reach: 686666, impressions: 2937955, spend: 28706.05, costPer1k: 41.8 },
  { name: "Education brand", market: "India campaign", reach: 653461, impressions: 1364548, spend: 5460.16, costPer1k: 8.36 },
  { name: "Education brand", market: "Foreign awareness", reach: 471124, impressions: 1231067, spend: 10750.45, costPer1k: 22.82 },
  { name: "Global awareness brand", market: "Foreign awareness", reach: 1365450, impressions: 2264999, spend: 15451.93, costPer1k: 11.32 },
];

export const GROWTH = {
  researchIndiaReach: [283907, 370461, 499944, 917983, 1087132, 1258652, 1445043, 1611146, 1803424, 1940043, 2248474, 2378687, 2993067],
  researchIndiaImpressions: [296285, 393875, 534592, 997197, 1201871, 1436596, 1656855, 1874887, 2099667, 2300094, 2729853, 2923032, 3748592],
  globalForeignReach: [32959, 137351, 173883, 247947, 312931, 359121, 405038, 456495, 540592, 589721, 1000957, 1365450],
  educationCarouselReach: [1404878, 1436234, 1458990, 1512074, 1537898, 1567588, 1585245, 1594621, 1601377, 1602351, 1650901, 1674463],
} as const;

export type SeoSite = { label: string; period: string; clicks: number; impressions: number; ctr: number; position: number };

export const SEO_SITES: SeoSite[] = [
  { label: "Academic publishing site", period: "2 months", clicks: 106, impressions: 3680, ctr: 2.9, position: 8.7 },
  { label: "Publication support site", period: "2 months", clicks: 56, impressions: 5490, ctr: 1, position: 17.7 },
  { label: "Research publication site", period: "28 days", clicks: 10, impressions: 203, ctr: 4.9, position: 13.2 },
];

export const SEO_TOTALS = { clicks: 172, impressions: 9373, pageSpeedGain: 4.5 } as const;

export const SERVICES = [
  { to: "/paid-ads", title: "Performance Ads", line: "Meta, Google & LinkedIn ads that scale reach", icon: "trend" },
  { to: "/seo", title: "SEO", line: "Rank on page one and stay there", icon: "search" },
  { to: "/social-media", title: "Social Media", line: "Posts and reels that people stop for", icon: "insta" },
  { to: "/web-development", title: "Web Development", line: "Custom, WordPress & Shopify sites", icon: "code" },
] as const;

export const formatInr = (n: number, digits = 0) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });

export const compact = (n: number) =>
  n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/, "") + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : String(n);
