"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("ak_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("ak_cookie_consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("ak_cookie_consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        left: "24px",
        right: "24px",
        maxWidth: "460px",
        background: "rgba(10, 14, 22, 0.92)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        borderRadius: "14px",
        padding: "20px 24px",
        color: "#ffffff",
        zIndex: 9990,
        boxShadow: "0 16px 48px rgba(0, 0, 0, 0.7)",
      }}
      role="region"
      aria-label="Cookie and Privacy Consent"
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "14px" }}>
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#c8ff3c",
            marginTop: "6px",
            flexShrink: 0,
          }}
        />
        <p style={{ margin: 0, fontSize: "0.85rem", lineHeight: 1.5, color: "rgba(255, 255, 255, 0.8)" }}>
          We use local storage preferences to preserve your audio and WebGL visual settings. Read our{" "}
          <Link href="/privacy" style={{ color: "#00f2fe", textDecoration: "underline" }}>
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
        <button
          onClick={handleDecline}
          style={{
            padding: "8px 16px",
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: "6px",
            color: "rgba(255, 255, 255, 0.8)",
            fontSize: "0.75rem",
            fontFamily: "var(--font-mono)",
            cursor: "pointer",
          }}
        >
          DECLINE
        </button>
        <button
          onClick={handleAccept}
          style={{
            padding: "8px 18px",
            background: "#c8ff3c",
            border: "none",
            borderRadius: "6px",
            color: "#05070a",
            fontWeight: 700,
            fontSize: "0.75rem",
            fontFamily: "var(--font-mono)",
            cursor: "pointer",
          }}
        >
          ACCEPT
        </button>
      </div>
    </div>
  );
}
