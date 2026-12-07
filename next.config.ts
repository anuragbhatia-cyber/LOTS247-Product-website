import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
