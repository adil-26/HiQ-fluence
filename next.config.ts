import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Local dev is opened over the LAN / 127.0.0.1 as well as localhost. Without
  // this, Next blocks the dev client (HMR + hydration) as a cross-origin asset.
  allowedDevOrigins: ["127.0.0.1", "localhost", "192.168.0.232"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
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
