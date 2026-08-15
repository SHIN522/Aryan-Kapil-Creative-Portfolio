"use client";

import { useEffect } from "react";

const playEffect = (audio: HTMLAudioElement, volume: number) => {
  try {
    audio.pause();
    audio.currentTime = 0;
    audio.volume = volume;
    audio.play().catch(() => {});
  } catch {}
};

export default function Soundscape() {
  useEffect(() => {
    const bloop = new Audio("/sounds/bloop.mp3");
    const arcade = new Audio("/sounds/arcade.mp3");
    const music = new Audio("/sounds/theme.mp3");
    music.loop = true;
    music.volume = 0.18;

    // Check localStorage for persisted user preference
    const isExplicitlyMuted = localStorage.getItem("portfolio_music_muted") === "true";
    let isMusicMuted = isExplicitlyMuted;
    let musicStarted = false;
    let portraitPlayed = false;
    let lastHover = "";

    const tryStartMusic = () => {
      if (isMusicMuted || musicStarted) return;
      music
        .play()
        .then(() => {
          musicStarted = true;
        })
        .catch(() => {
          // Autoplay blocked by browser policy; wait for first user gesture
          musicStarted = false;
        });
    };

    // 1. Attempt immediate autoplay on load
    if (!isMusicMuted) {
      tryStartMusic();
    }

    // 2. Fallback: Start on first user interaction ONLY IF not muted
    const handleFirstInteraction = () => {
      if (!isMusicMuted && !musicStarted) {
        tryStartMusic();
      }
    };

    const hover = (event: PointerEvent) => {
      const element = event.target instanceof Element ? event.target.closest("button,a,.portrait-polaroid") : null;
      if (!element) return;
      const key = element.className + element.tagName;
      if (key === lastHover) return;
      lastHover = key;

      if (element.classList.contains("portrait-polaroid")) {
        if (portraitPlayed) return;
        portraitPlayed = true;
        playEffect(bloop, 0.28);
        return;
      }
      playEffect(bloop, 0.2);
    };

    const click = (event: PointerEvent) => {
      const element = event.target instanceof Element ? event.target.closest("button,a") : null;
      if (element) {
        playEffect(arcade, 0.35);
      }
      handleFirstInteraction();
    };

    const leave = () => {
      lastHover = "";
    };

    // 3. Global toggle event handler
    const musicToggle = (event: Event) => {
      const enabled = (event as CustomEvent<boolean>).detail;
      if (enabled) {
        isMusicMuted = false;
        localStorage.setItem("portfolio_music_muted", "false");
        music.play().then(() => {
          musicStarted = true;
        }).catch(() => {});
      } else {
        isMusicMuted = true;
        localStorage.setItem("portfolio_music_muted", "true");
        music.pause();
        musicStarted = false;
      }
    };

    document.addEventListener("pointerover", hover);
    document.addEventListener("pointerout", leave);
    document.addEventListener("pointerdown", click);
    window.addEventListener("portfolio-music-toggle", musicToggle);

    return () => {
      document.removeEventListener("pointerover", hover);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("pointerdown", click);
      window.removeEventListener("portfolio-music-toggle", musicToggle);
      bloop.pause();
      arcade.pause();
      music.pause();
    };
  }, []);

  return null;
}
