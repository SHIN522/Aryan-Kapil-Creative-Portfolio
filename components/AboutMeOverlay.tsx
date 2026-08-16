"use client";

import { useState, useEffect } from "react";

export default function AboutMeOverlay({ close }: { close: () => void }) {
  const [musicOn, setMusicOn] = useState(true);

  useEffect(() => {
    // Remove any accidental inverted class from document
    document.documentElement.classList.remove("site-inverted");

    // Sync initial music state from localStorage
    const isMuted = localStorage.getItem("portfolio_music_muted") === "true";
    setMusicOn(!isMuted);
  }, []);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    localStorage.setItem("portfolio_music_muted", next ? "false" : "true");
    window.dispatchEvent(new CustomEvent("portfolio-music-toggle", { detail: next }));
  };

  return (
    <div
      className="about-backdrop"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(3, 5, 8, 0.95)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        zIndex: 999999,
        display: "flex",
        alignItems: "flex-end",
        animation: "fade 0.3s ease",
      }}
      onMouseDown={close}
    >
      <section
        className="about-card"
        style={{
          position: "relative",
          width: "100%",
          height: "min(90svh, 820px)",
          background: "#080c14",
          borderRadius: "24px 24px 0 0",
          borderTop: "2px solid #c02b21",
          padding: "clamp(36px, 6vw, 80px)",
          zIndex: 1000000,
          overflowY: "auto",
          boxShadow: "0 -20px 80px rgba(0,0,0,0.9)",
        }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="close"
          onClick={close}
          style={{
            position: "absolute",
            right: "28px",
            top: "28px",
            font: "11px 'DM Mono', monospace",
            letterSpacing: "0.12em",
            color: "#ffffff",
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            padding: "8px 16px",
            borderRadius: "20px",
            cursor: "pointer",
          }}
        >
          CLOSE ×
        </button>

        <div className="ghost-name" style={{ opacity: 0.04 }}>
          ARYAN KAPIL
        </div>

        <div className="about-art">
          <span>DIRECTOR</span>
          <span>ARTIST</span>
          <small>FILM / IMAGE / RHYTHM</small>
        </div>

        <div className="about-copy">
          <p className="eyebrow" style={{ color: "#c8ff3c", fontFamily: "var(--font-mono)", fontSize: "0.8rem", letterSpacing: "0.15em" }}>
            ABOUT ME / 2026
          </p>
          <h1 style={{ fontSize: "clamp(42px, 6vw, 84px)", textTransform: "uppercase", margin: "0 0 10px 0", lineHeight: 0.9 }}>
            Aryan Kapil
          </h1>
          <h2 style={{ fontSize: "14px", color: "#e9d3cc", textTransform: "uppercase", letterSpacing: "0.08em", margin: "16px 0" }}>
            Filmmaker, Director &amp; Visual Storyteller
          </h2>
          <p style={{ fontSize: "15px", lineHeight: 1.7, color: "rgba(244, 244, 245, 0.8)", marginBottom: "28px" }}>
            Hi, I&apos;m Aryan Kapil, a visual storyteller specializing in video editing and graphic design, with experience as a Director and Cinematographer. I craft emotion-driven narratives across formats, combining strong visuals with thoughtful storytelling to create work that feels cohesive, immersive, and intentionally designed from concept to final output.
          </p>

          <div className="contact-grid" style={{ marginBottom: "28px" }}>
            <a
              href="mailto:arkapil2007251@gmail.com?subject=Direct%20Inquiry"
              style={{
                padding: "16px 20px",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                background: "rgba(255, 255, 255, 0.04)",
                borderRadius: "10px",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <b style={{ font: "10px 'DM Mono'", color: "#bbb", letterSpacing: "0.1em" }}>EMAIL INQUIRY</b>
              <span style={{ color: "#c8ff3c", fontSize: "13px" }}>arkapil2007251@gmail.com ↗</span>
            </a>

            <a
              className="instagram-link"
              href="https://www.instagram.com/aryaaankapil/"
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "16px 20px",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                background: "rgba(255, 255, 255, 0.04)",
                borderRadius: "10px",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <b style={{ font: "10px 'DM Mono'", color: "#bbb", letterSpacing: "0.1em" }}>INSTAGRAM</b>
              <span style={{ color: "#00f2fe", fontSize: "13px" }}>@aryaaankapil ↗</span>
            </a>
          </div>

          <div className="about-controls" style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={toggleMusic}
              style={{
                padding: "8px 16px",
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "20px",
                color: "#ffffff",
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                cursor: "pointer",
              }}
            >
              {musicOn ? "MUSIC: ON ♫" : "MUSIC: OFF ✕"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
