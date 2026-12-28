import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  turbopack: { root: path.resolve(__dirname) },
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return Object.entries({
      "/judge": "/brief",
      "/study.html": "/methods",
      "/sources.html": "/references",
      "/study": "/methods",
      "/sources": "/references",
    }).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};
export default config;
