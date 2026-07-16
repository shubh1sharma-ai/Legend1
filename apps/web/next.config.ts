import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./src/lib/security-headers";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const apiHost = new URL(apiUrl).hostname;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: apiHost,
        pathname: "/api/uploads/**",
      },
      {
        protocol: "https",
        hostname: apiHost,
        pathname: "/api/uploads/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: buildSecurityHeaders(),
      },
    ];
  },
};

export default nextConfig;
