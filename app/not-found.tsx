import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Signal Lost | Aryan Kapil",
  description: "The requested cinematic frequency or spatial sector could not be located.",
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#05070a",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Grid & Glitch Scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "600px",
          background: "rgba(10, 14, 22, 0.75)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "16px",
          padding: "48px 36px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.8rem",
            color: "#ff4757",
            letterSpacing: "0.2em",
            marginBottom: "16px",
          }}
        >
          // ERROR_SIGNAL_404_NOT_FOUND
        </div>

        <h1
          style={{
            fontSize: "clamp(3.5rem, 10vw, 6rem)",
            lineHeight: 0.9,
            fontWeight: 900,
            margin: "0 0 16px 0",
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          404
        </h1>

        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255, 255, 255, 0.7)",
            lineHeight: 1.6,
            marginBottom: "32px",
          }}
        >
          The coordinate or cinematic frequency you were seeking has drifted outside our broadcast range.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#c8ff3c",
              color: "#05070a",
              padding: "14px 28px",
              borderRadius: "8px",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.05em",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "transform 0.2s",
            }}
          >
            ← RETURN TO STUDIO
          </Link>
          <Link
            href="/showreel"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#ffffff",
              padding: "14px 28px",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "0.85rem",
              letterSpacing: "0.05em",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            WATCH SHOWREEL →
          </Link>
        </div>
      </div>
    </main>
  );
}
