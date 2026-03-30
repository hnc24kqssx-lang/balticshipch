import type { NextConfig } from "next";

/**
 * W trybie dev Next.js 15 blokuje żądania do /_next/* z „obcego” hosta (np. IP w LAN).
 * Bez tego: 400/403 na chunkach CSS/JS → ChunkLoadError i „goła” strona.
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/allowedDevOrigins
 */
const extraDevOrigins =
  process.env.NEXT_DEV_ALLOWED_ORIGINS?.split(/[,;\s]+/).map((s) => s.trim()).filter(Boolean) ??
  [];

const nextConfig: NextConfig = {
  allowedDevOrigins: [...new Set([...extraDevOrigins, "192.168.0.157", "127.0.0.1"])],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
};

export default nextConfig;
