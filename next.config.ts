import type { NextConfig } from "next";

// Static export: works on GitHub Pages and Vercel.
// For GitHub Pages under /portfolio set NEXT_PUBLIC_BASE_PATH=/portfolio (the workflow does it).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
