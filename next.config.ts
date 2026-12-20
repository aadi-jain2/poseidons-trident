import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  turbopack: { root: path.resolve(__dirname) },
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return Object.entries({
      "/research": "/science",
      "/design": "/science#materials",
      "/downloads": "/references#project-documents",
      "/process": "/about#decisions",
      "/judge": "/brief",
    }).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};
export default config;
