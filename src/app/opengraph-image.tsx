import { ImageResponse } from "next/og";
import { profile } from "@/config/profile";

export const runtime = "edge";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(ellipse at top left, #4c1d95 0%, #000 60%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#f472b6",
          }}
        >
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1.05,
              backgroundImage: "linear-gradient(90deg, #ec4899, #a855f7)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {profile.name}
          </div>
          <div style={{ fontSize: 40, color: "#e5e7eb", maxWidth: 1000 }}>
            {profile.role}
          </div>
          <div style={{ fontSize: 24, color: "#9ca3af", marginTop: 16 }}>
            LLMs · RAG · Voice AI · Multi-Agent · LangGraph · LiveKit · {profile.availability}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#d1d5db",
          }}
        >
          <span>{profile.location}</span>
          <span>{profile.siteUrl.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
