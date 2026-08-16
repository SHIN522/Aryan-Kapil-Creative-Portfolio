"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import RamenScene from "./RamenScene";
import AboutMeOverlay from "./AboutMeOverlay";

export default function RamenHub() {
  const [about, setAbout] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const page = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOpenAbout = () => setAbout(true);
    window.addEventListener("open-about-overlay", handleOpenAbout);

    const isMuted = localStorage.getItem("portfolio_music_muted") === "true";
    setMusicOn(!isMuted);

    const handleMusicToggle = (e: Event) => {
      const enabled = (e as CustomEvent<boolean>).detail;
      setMusicOn(enabled);
    };
    window.addEventListener("portfolio-music-toggle", handleMusicToggle);

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      window.removeEventListener("open-about-overlay", handleOpenAbout);
      window.removeEventListener("portfolio-music-toggle", handleMusicToggle);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    localStorage.setItem("portfolio_music_muted", next ? "false" : "true");
    window.dispatchEvent(new CustomEvent("portfolio-music-toggle", { detail: next }));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const move = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    page.current?.style.setProperty("--home-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    page.current?.style.setProperty("--home-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    page.current?.style.setProperty("--home-rx", `${(event.clientX - rect.left - rect.width / 2) / rect.width}`);
    page.current?.style.setProperty("--home-ry", `${(event.clientY - rect.top - rect.height / 2) / rect.height}`);
  };

  return (
    <main ref={page} className="ramen-page" onPointerMove={move}>
      <RamenScene onAbout={() => setAbout(true)} />
      <div className="home-grain" aria-hidden="true" />
      <div className="cursor-field" aria-hidden="true" />

      {/* Top Header */}
      <header className="home-top-header">
        <span className="home-brand">
          ARYAN KAPIL <span className="home-brand-sub">/ FILM &amp; MOTION</span>
        </span>
      </header>

      {!about && (
        <div className="ramen-hero-container">
          <div className="ramen-intro">
            <p className="hero-eyebrow">ARYAN KAPIL / 2026</p>
            <h1>
              Filmmaker,<br />
              Director &amp;<br />
              <i>Visual Storyteller.</i>
              <small>MAKING EMOTION-DRIVEN NARRATIVES</small>
            </h1>

            {/* Primary Action Buttons */}
            <div className="hero-cta-group">
              <a
                href="mailto:arkapil2007251@gmail.com?subject=Direct%20Inquiry"
                className="hero-cta-btn primary"
              >
                DIRECT INQUIRY ↗
              </a>

              <Link
                href="/showreel"
                onClick={(e) => e.stopPropagation()}
                className="hero-cta-btn secondary"
              >
                WATCH SHOWREEL →
              </Link>
            </div>
          </div>

          {/* Polaroid Portrait Picture */}
          <figure className="portrait-polaroid">
            <img src="/images/aryan-polaroid.png" alt="Aryan Kapil — Filmmaker &amp; Visual Director" />
            <figcaption>ARYAN KAPIL / 2026</figcaption>
          </figure>
        </div>
      )}

      {/* Floating Navigation Dock */}
      {!about && (
        <nav className="floating-nav" aria-label="Portfolio navigation">
          <Link href="/showreel">
            <span>01</span> SHOWREEL <i>↗</i>
          </Link>
          <Link href="/showreel?view=archive">
            <span>02</span> WORK PROFILES <i>↗</i>
          </Link>
          <Link href="/graphic-design">
            <span>03</span> GRAPHIC DESIGN <i>↗</i>
          </Link>
          <button type="button" onClick={() => setAbout(true)}>
            <span>04</span> ABOUT ME <i>↗</i>
          </button>
        </nav>
      )}

      {/* Spatial Guide Footer Bar (Bottom Left, completely separate from right nav) */}
      <div className="spatial-guide">
        <span>DRAG TO EXPLORE 3D STUDIO</span>
        <button onClick={toggleMusic} className="audio-toggle-pill" aria-label="Toggle background music" style={{ pointerEvents: "auto" }}>
          {musicOn ? "MUSIC: ON ♫" : "MUSIC: OFF ✕"}
        </button>
      </div>

      {about && <AboutMeOverlay close={() => setAbout(false)} />}
    </main>
  );
}
