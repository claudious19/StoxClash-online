import type { NextConfig } from "next";

// Statischer Export für GitHub Pages. In der CI ist NEXT_PUBLIC_BASE_PATH=/StoxClash-online,
// lokal bleibt er leer.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
