import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./src/lib/security-headers";

import path from "path";

const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:4000";
if (process.env.VERCEL === "1" && !process.env.NEXT_PUBLIC_API_URL?.trim()) {
  throw new Error(
    "NEXT_PUBLIC_API_URL is required on Vercel (e.g. https://your-api.vercel.app). Set it in Project Settings → Environment Variables, then redeploy."
  );
}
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
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
        pathname: "/**",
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
