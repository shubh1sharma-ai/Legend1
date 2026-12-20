import { ImageResponse } from "next/og";

/** Node runtime — Edge bundle for `next/og` exceeds Vercel Hobby 1 MB limit. */
export const runtime = "nodejs";
export const alt = "Indo Legal Services";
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
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0a1628 0%, #152a45 55%, #1a3a52 100%)",
          color: "white",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#c4a35a",
            marginBottom: 24,
          }}
        >
          Corporate Law · New Delhi
        </div>
        <div style={{ fontSize: 72, lineHeight: 1.1, maxWidth: 900 }}>
          Indo Legal Services
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            color: "rgba(255,255,255,0.7)",
            maxWidth: 800,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          Redefining Legal Assistance.
        </div>
      </div>
    ),
    { ...size }
  );
}
