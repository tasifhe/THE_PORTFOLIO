import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (typically ~20-30% smaller than WebP), WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Portfolio images rarely change; cache optimized variants for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        // Demo clips, game art and the CV are static; let browsers and the CDN cache them.
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
