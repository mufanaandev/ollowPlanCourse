import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // No framework badge on the page.
  devIndicators: false,
  // Keep `next dev` from writing instruction files into the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
