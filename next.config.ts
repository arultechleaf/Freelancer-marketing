import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["simple-icons"],
    inlineCss: true,
  },
};
export default nextConfig;
