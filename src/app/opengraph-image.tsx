import { ImageResponse } from "next/og";

export const alt =
  "Stetho Studio — Doctor personal branding, healthcare video production, and social media management.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#04050c",
          color: "#ffffff",
          position: "relative",
        }}
      >
        {/* Brand glow */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background:
              "radial-gradient(closest-side, rgba(23,23,242,0.55), rgba(23,23,242,0))",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -220,
            left: -100,
            width: 480,
            height: 480,
            borderRadius: 9999,
            background:
              "radial-gradient(closest-side, rgba(23,23,242,0.35), rgba(23,23,242,0))",
          }}
        />

        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 24,
              background: "#1717f2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: "16px solid transparent",
                borderBottom: "16px solid transparent",
                borderLeft: "28px solid #ffffff",
                marginLeft: 8,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 10,
                left: 10,
                width: 12,
                height: 12,
                borderRadius: 9999,
                background: "#f70101",
              }}
            />
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: -1 }}>
            Stetho Studio
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 8,
              color: "#9aa2ff",
              textTransform: "uppercase",
            }}
          >
            Creative Media Agency for Healthcare Professionals
          </div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, maxWidth: 880 }}>
            Your Expertise Deserves to Be Seen.
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#8b93af",
          }}
        >
          <div>Care. Create. Connect.</div>
          <div style={{ color: "#6e76ff" }}>www.stethostudio.com</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
