import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Aryan Kapil — Creative Portfolio | Filmmaker & Visual Storyteller";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#05070a",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Background Accent Gradients */}
        <div
          style={{
            position: "absolute",
            top: "-150px",
            right: "-150px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0, 242, 254, 0.25) 0%, rgba(0,0,0,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            left: "-100px",
            width: "450px",
            height: "450px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200, 255, 60, 0.2) 0%, rgba(0,0,0,0) 70%)",
          }}
        />

        {/* Top Bar Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              fontSize: "18px",
              letterSpacing: "0.2em",
              color: "#c8ff3c",
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            ARYAN KAPIL // CREATIVE PORTFOLIO
          </div>
          <div
            style={{
              padding: "8px 16px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "20px",
              fontSize: "14px",
              color: "#ffffff",
            }}
          >
            FILMMAKER • DIRECTOR • 3D VISUAL SYSTEMS
          </div>
        </div>

        {/* Main Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "68px",
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.05,
              margin: 0,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
            }}
          >
            Cinematic Narratives &amp; Spatial 3D Systems
          </h1>
          <p
            style={{
              fontSize: "24px",
              color: "rgba(255, 255, 255, 0.7)",
              margin: 0,
              maxWidth: "850px",
              lineHeight: 1.4,
            }}
          >
            Award-winning director &amp; lead editor. Featuring the 3D Sony PSP Showreel, 3D Graphic Design Globe, and Kalakriti 4.0 Best Film Winner archives.
          </p>
        </div>

        {/* Bottom Bar Badges */}
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <div
            style={{
              padding: "10px 20px",
              background: "rgba(200, 255, 60, 0.15)",
              border: "1px solid #c8ff3c",
              borderRadius: "8px",
              color: "#c8ff3c",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            🏆 BEST FILM WINNER • KALAKRITI 4.0
          </div>
          <div
            style={{
              padding: "10px 20px",
              background: "rgba(0, 242, 254, 0.15)",
              border: "1px solid #00f2fe",
              borderRadius: "8px",
              color: "#00f2fe",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            🌐 THREE.JS 3D CONSTELLATION
          </div>
          <div
            style={{
              fontSize: "16px",
              color: "rgba(255, 255, 255, 0.5)",
              marginLeft: "auto",
            }}
          >
            MUMBAI, INDIA
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
