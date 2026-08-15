"use client";

import { useState, useEffect } from "react";

export default function AboutMeOverlay({ close }: { close: () => void }) {
  const [inverted, setInverted] = useState(false);
  const [musicOn, setMusicOn] = useState(true);

  useEffect(() => {
    // Check initial invert state from document
    const isCurrentlyInverted = document.documentElement.classList.contains("site-inverted");
    setInverted(isCurrentlyInverted);

    // Check initial music state from localStorage
    const isMuted = localStorage.getItem("portfolio_music_muted") === "true";
    setMusicOn(!isMuted);
  }, []);

  const toggleInvert = () => {
    const next = !inverted;
    setInverted(next);
    document.documentElement.classList.toggle("site-inverted", next);
  };

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    localStorage.setItem("portfolio_music_muted", next ? "false" : "true");
    window.dispatchEvent(new CustomEvent("portfolio-music-toggle", { detail: next }));
  };

  return (
    <div className="about-backdrop" onMouseDown={close}>
      <section className="about-card" onMouseDown={(event) => event.stopPropagation()}>
        <button className="close" onClick={close}>
          CLOSE ×
        </button>
        <div className="ghost-name">ARYAN KAPIL</div>
        <div className="about-art">
          <span>DIRECTOR</span>
          <span>ARTIST</span>
          <small>FILM / IMAGE / RHYTHM</small>
        </div>
        <div className="about-copy">
          <p className="eyebrow">ABOUT ME / 2026</p>
          <h1>Aryan Kapil</h1>
          <h2>Filmmaker, Director &amp; Visual Storyteller</h2>
          <p>
            Hi, I&apos;m Aryan Kapil, a visual storyteller specializing in video editing and graphic design, with experience as a Director and Cinematographer. I craft emotion-driven narratives across formats, combining strong visuals with thoughtful storytelling to create work that feels cohesive, immersive, and intentionally designed from concept to final output.
          </p>
          <div className="contact-grid">
            <a href="mailto:arkapil2007251@gmail.com">
              <b>EMAIL</b>
              <span>arkapil2007251@gmail.com ↗</span>
            </a>
            <a className="instagram-link" href="https://www.instagram.com/aryaaankapil/" target="_blank" rel="noreferrer">
              <b>INSTAGRAM</b>
              <span>@aryaaankapil ↗</span>
            </a>
          </div>
          <div className="about-controls">
            <button onClick={toggleInvert}>
              {inverted ? "INVERT: ON" : "INVERT: OFF"}
            </button>
            <button onClick={toggleMusic}>
              {musicOn ? "MUSIC: ON" : "MUSIC: OFF"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
