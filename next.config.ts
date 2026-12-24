import type { NextConfig } from "next";

const moved: [string, string][] = [
  ["/platform/form-scheduling", "/platform/meetings"], ["/platform/crm-routing", "/platform/routing"], ["/platform/handoff", "/platform/routing"],
  ["/platform/linkpage", "/platform/meetings"], ["/platform/orchestrator", "/platform/routing"], ["/platform/site-concierge", "/platform/ai-qualification"],
  ["/platform/web-engagement", "/platform/lead-scoring"], ["/enterprise", "/pricing"], ["/contact", "/about"], ["/careers", "/about"],
  ["/favicon.ico", "/icon.svg"], ["/reviews", "/"], ["/integrations", "/"], ["/resources", "/"], ["/resources/customer-stories", "/"],
];

// Webpack production build is used for Hostinger (no Turbopack native bindings).
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() { return moved.map(([source, destination]) => ({ source, destination, permanent: false })); },
};

export default nextConfig;
