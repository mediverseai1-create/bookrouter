import type { NextConfig } from "next";

// Webpack production build is used for Hostinger (no Turbopack native bindings).
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
