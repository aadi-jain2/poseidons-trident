import { ImageResponse } from "next/og";
import { project } from "@/content/project";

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
          justifyContent: "center",
          padding: "80px",
          background: "#06161B",
          color: "#EAF4EF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#45B5B0" }}>
          Student research in environmental biotechnology
        </div>
        <div style={{ fontSize: 64, marginTop: 24, fontWeight: 600 }}>{project.titleDisplay}</div>
        <div style={{ fontSize: 28, marginTop: 24, maxWidth: 900, color: "#EAF4EFcc", lineHeight: 1.4 }}>
          {project.oneLineDescription}
        </div>
      </div>
    ),
    { ...size },
  );
}
