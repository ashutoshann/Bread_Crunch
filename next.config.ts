import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // हे सेटिंग बिल्ड दरम्यान TypeScript एरर्स दुर्लक्षित करेल
    ignoreBuildErrors: true,
  },
};

export default nextConfig;