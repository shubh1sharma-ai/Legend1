import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./src/lib/security-headers";

import path from "path";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const apiHost = new URL(apiUrl).hostname;

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname, "../../"),
  },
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
