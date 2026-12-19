import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { portfolioHome, portfolioServicePath } from "@/lib/portfolio";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("keeps job navigation on the main job portfolio", () => {
    expect(portfolioHome("job")).toBe("/");
    for (const path of ["/paid-ads", "/seo", "/social-media", "/web-development"] as const) {
      expect(portfolioServicePath("job", path)).toBe(path);
    }
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(["/job", "/job/paid-ads", "/job/seo", "/job/social-media", "/job/web-development"])(
    "matches the job portfolio page %s",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

      const matches = router.matchRoutes(path);

      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );
});
