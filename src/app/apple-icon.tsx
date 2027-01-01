import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0066d1" }}>
        <svg width="122" height="92" viewBox="12 16 238 180">
          <path fill="#fff" d="M44 19l71 124-28 49L15 68zM130 19l72 124-29 49-72-124zM217 22l30 51-28 50-31-51z" />
        </svg>
      </div>
    ),
    size,
  );
}
