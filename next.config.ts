import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Placeholder product photos (see src/lib/shoes.ts)
      { protocol: "https", hostname: "static.nike.com", pathname: "/a/images/**" },
      { protocol: "https", hostname: "assets.adidas.com", pathname: "/images/**" },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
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
