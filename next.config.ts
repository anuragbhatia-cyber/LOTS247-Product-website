import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Browsers must always pick up the latest service worker.
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/solutions/care",
        destination: "/solutions/private-vehicle-owners/roadcare",
        permanent: true,
      },
      {
        source: "/solutions/bsafe",
        destination: "/solutions/enterprise/bsafe",
        permanent: true,
      },
      {
        source: "/solutions/vcare",
        destination: "/solutions/enterprise/vcare",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
