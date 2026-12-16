import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/practice-areas/:slug",
        destination: "/practices/:slug",
        permanent: true,
      },
    ];
  },
  turbopack: {
    // Pin the workspace root to this folder (a stray lockfile in a parent dir confuses inference).
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
