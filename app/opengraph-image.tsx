import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";

export const alt = `${siteConfig.name} — ${siteConfig.tagline.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #030712 0%, #0f172a 45%, #042f2e 100%)",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            maxWidth: 900,
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#22d3ee",
            }}
          >
            Baltic Ship Chandler
          </span>
          <span
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#f8fafc",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            {siteConfig.tagline.en}
          </span>
          <span
            style={{
              fontSize: 28,
              color: "#94a3b8",
              marginTop: 8,
            }}
          >
            Szczecin · Baltic ports · 24/7 operations
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
