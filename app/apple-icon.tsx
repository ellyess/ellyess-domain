import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/* The E mark from icon.svg, drawn at 180px. iOS rounds the corners itself. */
const INK = "#e8eaed";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#111316",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", position: "relative", width: 68, height: 90 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 20, height: 90, background: INK }} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 68, height: 20, background: INK }} />
          <div style={{ position: "absolute", left: 0, top: 35, width: 54, height: 20, background: INK }} />
          <div style={{ position: "absolute", left: 0, top: 70, width: 68, height: 20, background: INK }} />
        </div>
      </div>
    ),
    size,
  );
}
