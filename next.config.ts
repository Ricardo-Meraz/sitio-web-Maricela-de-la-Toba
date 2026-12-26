import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SSR completo: las obras y los metadatos llegan en el HTML y los 404 conservan su estado.
  cacheComponents: false,
  htmlLimitedBots: /.*/,
  experimental: { serverActions: { bodySizeLimit: "4.25mb" } },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
