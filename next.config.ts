import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only for "next dev": lets the site work at 127.0.0.1 and from a phone on
  // the same Wi-Fi. Without this, Next.js blocks the scripts there.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*"],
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
