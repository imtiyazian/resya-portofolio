import { ImageResponse } from "next/og";
import { portfolio } from "@/content/portfolio";

export const alt = "Resya Zahrani Yulian — Finance, Accounting & Auditing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "76px 90px", background: "#f8f7f3", color: "#193443", position: "relative" }}>
      <div style={{ position: "absolute", right: -50, top: -100, width: 490, height: 800, border: "1px solid #c3a16d", borderRadius: "50%", opacity: 0.4 }} />
      <div style={{ fontSize: 16, letterSpacing: 5, color: "#8b6b3d", marginBottom: 40 }}>FINANCE. ACCOUNTING. AUDITING.</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontFamily: "serif", lineHeight: 1.12 }}><span>Resya Zahrani</span><span>Yulian.</span></div>
      <div style={{ fontSize: 23, marginTop: 32 }}>{portfolio.title}</div>
      <div style={{ width: 64, height: 2, background: "#b4935f", marginTop: 42 }} />
      <div style={{ fontSize: 18, marginTop: 22, color: "#5b6870" }}>Precision. Purpose. Perspective.</div>
    </div>,
    size,
  );
}
