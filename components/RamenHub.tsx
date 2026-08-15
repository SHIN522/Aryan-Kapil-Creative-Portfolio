"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import RamenScene from "./RamenScene";
import AboutMeOverlay from "./AboutMeOverlay";

export default function RamenHub() {
  const [about, setAbout] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const page = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOpenAbout = () => setAbout(true);
    window.addEventListener("open-about-overlay", handleOpenAbout);

    // Sync initial music state from localStorage
    const isMuted = localStorage.getItem("portfolio_music_muted") === "true";
    setMusicOn(!isMuted);

    const handleMusicToggle = (e: Event) => {
      const enabled = (e as CustomEvent<boolean>).detail;
      setMusicOn(enabled);
    };
    window.addEventListener("portfolio-music-toggle", handleMusicToggle);

    return () => {
      window.removeEventListener("open-about-overlay", handleOpenAbout);
      window.removeEventListener("portfolio-music-toggle", handleMusicToggle);
    };
  }, []);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    localStorage.setItem("portfolio_music_muted", next ? "false" : "true");
    window.dispatchEvent(new CustomEvent("portfolio-music-toggle", { detail: next }));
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
      <figure className="portrait-polaroid">
        <img src="/images/aryan-polaroid.png" alt="Aryan Kapil" />
        <figcaption>ARYAN KAPIL / 2026</figcaption>
      </figure>
      <div className="ramen-intro">
        <p>ARYAN KAPIL / 2026</p>
        <h1>
          Filmmaker,<br />
          Director &amp;<br />
          <i>Visual Storyteller.</i>
          <small>MAKING EMOTION-DRIVEN NARRATIVES</small>
        </h1>
      </div>
      <nav className="floating-nav" aria-label="Portfolio navigation">
        <Link href="/showreel">
          <span>01</span> SHOWREEL <i>↗</i>
        </Link>
        <Link href="/graphic-design">
          <span>02</span> GRAPHIC DESIGN <i>↗</i>
        </Link>
        <button onClick={() => setAbout(true)}>
          <span>03</span> ABOUT ME <i>↗</i>
        </button>
      </nav>
      <div className="spatial-guide">
        <span>DRAG TO EXPLORE</span>
        <div className="spatial-right-group">
          <button onClick={toggleMusic} className="audio-toggle-pill" aria-label="Toggle background music">
            {musicOn ? "MUSIC: ON ♫" : "MUSIC: OFF ✕"}
          </button>
          <span>SELECT A SIGN TO NAVIGATE</span>
        </div>
      </div>
      {about && <AboutMeOverlay close={() => setAbout(false)} />}
    </main>
  );
}


