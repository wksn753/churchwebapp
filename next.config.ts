import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: [
      "external-content.duckduckgo.com",
      "get.pxhere.com", // the actual image source
    ],
  },
};

export default nextConfig;
