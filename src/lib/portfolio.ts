export type PortfolioVariant = "client" | "job";

export type ClientServicePath = "/paid-ads" | "/seo" | "/social-media" | "/web-development";
export type JobServicePath = `/job${ClientServicePath}`;
export type ServiceLinkPath = ClientServicePath | JobServicePath;
export type PortfolioHomePath = "/" | "/job";

const JOB_PATHS: Record<ClientServicePath, JobServicePath> = {
  "/paid-ads": "/job/paid-ads",
  "/seo": "/job/seo",
  "/social-media": "/job/social-media",
  "/web-development": "/job/web-development",
};

export function portfolioHome(variant: PortfolioVariant): PortfolioHomePath {
  return variant === "job" ? "/job" : "/";
}

export function portfolioServicePath(variant: PortfolioVariant, path: ClientServicePath): ServiceLinkPath {
  return variant === "job" ? JOB_PATHS[path] : path;
}
