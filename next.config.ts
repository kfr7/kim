import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Pages from the previous Kimberly Vanessa site.
    return [
      { source: "/work-with-me", destination: "/en/coaching", permanent: true },
      { source: "/workouts", destination: "/", permanent: true },
      { source: "/diet", destination: "/", permanent: true },
      { source: "/start-over", destination: "/", permanent: true },
      { source: "/shop", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
