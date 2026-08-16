import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Aryan Kapil Creative Portfolio",
  description: "Privacy practices and data handling policies for Aryan Kapil's creative studio.",
};

export default function PrivacyPage() {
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
        Privacy Policy
      </h1>

      <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-mono)", fontSize: "0.85rem", marginBottom: "48px" }}>
        EFFECTIVE DATE: AUGUST 2026 // VERSION 1.0
      </p>

      <section style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "1.4rem", color: "#00f2fe", marginBottom: "12px" }}>1. Overview &amp; Commitment</h2>
        <p style={{ color: "rgba(255,255,255,0.8)" }}>
          Aryan Kapil Creative Portfolio is an independent showcase dedicated to cinematography, film direction, and visual design. We respect your privacy and believe in zero unauthorized data harvesting or surveillance.
        </p>
      </section>

      <section style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "1.4rem", color: "#00f2fe", marginBottom: "12px" }}>2. Information Collection</h2>
        <p style={{ color: "rgba(255,255,255,0.8)" }}>
          We only collect information that you explicitly provide when submitting an inquiry or project proposal via the contact modal (such as your name, email address, and project brief). We do not sell or lease your personal data.
        </p>
      </section>

      <section style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "1.4rem", color: "#00f2fe", marginBottom: "12px" }}>3. Cookies &amp; Local Storage</h2>
        <p style={{ color: "rgba(255,255,255,0.8)" }}>
          We use strictly necessary browser storage (such as <code>localStorage</code>) only to remember your UI preferences (audio mute states, cookie banner dismissal, and theme settings). No invasive third-party tracking cookies are deployed.
        </p>
      </section>

      <section style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "1.4rem", color: "#00f2fe", marginBottom: "12px" }}>4. Direct Contact &amp; Inquiries</h2>
        <p style={{ color: "rgba(255,255,255,0.8)" }}>
          For inquiries regarding privacy or to request data removal, reach out directly at:
          <br />
          <strong>Email:</strong>{" "}
          <a href="mailto:arkapil2007251@gmail.com" style={{ color: "#c8ff3c" }}>
            arkapil2007251@gmail.com
          </a>
          <br />
          <strong>Location:</strong> Mumbai, Maharashtra, India
        </p>
      </section>
    </main>
  );
}
