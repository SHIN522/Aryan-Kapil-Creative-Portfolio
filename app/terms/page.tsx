import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Aryan Kapil Creative Portfolio",
  description: "Terms of service, intellectual property, and commission terms for Aryan Kapil.",
};

export default function TermsPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#05070a",
        color: "#ffffff",
        padding: "clamp(40px, 8vw, 100px) clamp(20px, 6vw, 120px)",
        maxWidth: "900px",
        margin: "0 auto",
        lineHeight: 1.7,
        fontFamily: "var(--font-sans), sans-serif",
      }}
    >
      <Link
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          color: "#c8ff3c",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.8rem",
          textDecoration: "none",
          marginBottom: "40px",
          letterSpacing: "0.05em",
        }}
      >
        ← BACK TO STUDIO
      </Link>

      <h1
        style={{
          fontSize: "clamp(2.5rem, 6vw, 4rem)",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: 1.05,
          marginBottom: "20px",
          textTransform: "uppercase",
        }}
      >
        Terms &amp; Conditions
      </h1>

      <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-mono)", fontSize: "0.85rem", marginBottom: "48px" }}>
        EFFECTIVE DATE: AUGUST 2026 // VERSION 1.0
      </p>

      <section style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "1.4rem", color: "#00f2fe", marginBottom: "12px" }}>1. Intellectual Property</h2>
        <p style={{ color: "rgba(255,255,255,0.8)" }}>
          All film reels, photographic stills, graphic design artworks, 3D interactive assets, and source code displayed across this portfolio are the proprietary intellectual property of <strong>Aryan Kapil</strong> and respective credited production collaborators. Unauthorized redistribution or commercial replication without explicit written authorization is prohibited.
        </p>
      </section>

      <section style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "1.4rem", color: "#00f2fe", marginBottom: "12px" }}>2. Commissions &amp; Directorial Engagements</h2>
        <p style={{ color: "rgba(255,255,255,0.8)" }}>
          All commercial film directing, editing, and visual design commission engagements are formalized via signed agreements detailing deliverables, revision cycles, and licensing rights before production commences.
        </p>
      </section>

      <section style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "1.4rem", color: "#00f2fe", marginBottom: "12px" }}>3. Contact &amp; Business Representation</h2>
        <p style={{ color: "rgba(255,255,255,0.8)" }}>
          For inquiries or rights clearances:
          <br />
          <strong>Direct Contact:</strong>{" "}
          <a href="mailto:arkapil2007251@gmail.com" style={{ color: "#c8ff3c" }}>
            arkapil2007251@gmail.com
          </a>
        </p>
      </section>
    </main>
  );
}
