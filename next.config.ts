import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  redirects() {
    return [
      {
        source: "/research",
        destination: "/verdaqua/research",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
