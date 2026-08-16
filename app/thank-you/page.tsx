import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You — Transmission Received | Aryan Kapil",
  description: "Your inquiry has been successfully transmitted to Aryan Kapil's studio.",
};

export default function ThankYouPage() {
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
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "600px",
          background: "rgba(10, 14, 22, 0.75)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(200, 255, 60, 0.3)",
          borderRadius: "16px",
          padding: "48px 36px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(200, 255, 60, 0.15)",
            color: "#c8ff3c",
            padding: "6px 14px",
            borderRadius: "20px",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            marginBottom: "20px",
          }}
        >
          ✓ TRANSMISSION CONFIRMED
        </div>

        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
            lineHeight: 1.05,
            fontWeight: 900,
            margin: "0 0 16px 0",
            letterSpacing: "-0.02em",
            color: "#ffffff",
            textTransform: "uppercase",
          }}
        >
          Message Received
        </h1>

        <p
          style={{
            fontSize: "1.05rem",
            color: "rgba(255, 255, 255, 0.8)",
            lineHeight: 1.6,
            marginBottom: "32px",
          }}
        >
          Thank you for reaching out. Aryan Kapil will review your project brief and respond within 24 hours.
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
            }}
          >
            ← BACK TO STUDIO
          </Link>
          <Link
            href="/graphic-design"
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
            3D DESIGN GLOBE →
          </Link>
        </div>
      </div>
    </main>
  );
}
