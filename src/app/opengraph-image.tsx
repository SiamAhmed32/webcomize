import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}. Stop running your business from your inbox.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", color: "#fff", backgroundColor: "#01071a", backgroundImage: "linear-gradient(205deg, #0755b8 0%, #082b78 34%, #01071a 72%)" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 38, letterSpacing: "-0.02em" }}>
          <svg width="96" height="73" viewBox="12 16 238 180" style={{ marginRight: 22 }}>
            <path fill="#fff" d="M44 19l71 124-28 49L15 68zM130 19l72 124-29 49-72-124zM217 22l30 51-28 50-31-51z" />
          </svg>
          {site.name}
        </div>
        <div style={{ display: "flex", maxWidth: 1000, fontSize: 98, lineHeight: 1.02, letterSpacing: "-0.05em" }}>Stop running your business from your inbox.</div>
        <div style={{ display: "flex", fontSize: 30, color: "#cfe4ff" }}>Websites, online shops, custom software, mobile apps and AI automation</div>
      </div>
    ),
    size,
  );
}
