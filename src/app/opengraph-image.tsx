import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Hyvion Technologies — Custom Websites, E-commerce, Shopify & SEO";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoBuffer = readFileSync(
    join(process.cwd(), "public", "brand", "hyvion-logo.png")
  );
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #06162D 0%, #092142 60%, #06162D 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar with official Hyvion logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#FFFFFF",
              borderRadius: 14,
              padding: "10px 20px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoDataUri}
              alt="Hyvion Technologies"
              width={180}
              height={99}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid rgba(142, 219, 255, 0.35)",
              background: "rgba(11, 34, 66, 0.8)",
              fontSize: 16,
              color: "#8EDBFF",
            }}
          >
            hyviontechnologies.vercel.app
          </div>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -1.5,
            }}
          >
            <span>Websites &amp; Online Stores</span>
            <span style={{ color: "#8EDBFF" }}>Built to Load Fast and Sell</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 23,
              color: "rgba(230, 247, 255, 0.85)",
              lineHeight: 1.4,
            }}
          >
            Custom Next.js Websites · E-commerce · Shopify · WordPress · Technical SEO
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(142, 219, 255, 0.2)",
            paddingTop: 24,
            fontSize: 18,
            color: "#8EDBFF",
          }}
        >
          <span>Lahore, Pakistan · Remote Worldwide</span>
          <span style={{ color: "#00D9FF", fontWeight: 600 }}>
            PKR &amp; USD Transparent Pricing
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
