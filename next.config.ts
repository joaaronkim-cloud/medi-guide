import { existsSync } from "node:fs";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Add public/images/aaron.jpg and the next build shows it on the homepage.
  env: { HAS_PORTRAIT: existsSync("public/images/aaron.jpg") ? "yes" : "no" },
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
