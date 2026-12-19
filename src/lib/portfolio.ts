export type PortfolioVariant = "client" | "job";

export type ClientServicePath = "/paid-ads" | "/seo" | "/social-media" | "/web-development";
export type JobServicePath = `/job${ClientServicePath}`;
export type ServiceLinkPath = ClientServicePath | JobServicePath;
export type PortfolioHomePath = "/" | "/job";

export function portfolioHome(_variant: PortfolioVariant): PortfolioHomePath {
  return "/";
}

export function portfolioServicePath(_variant: PortfolioVariant, path: ClientServicePath): ServiceLinkPath {
  return path;
}
