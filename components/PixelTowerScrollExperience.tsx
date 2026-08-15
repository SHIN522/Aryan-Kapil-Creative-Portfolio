"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";

// Chiptune Step & Ambiance Synth
class TowerAudioSynth {
  ctx: AudioContext | null = null;
  muted: boolean = false;
  lastStepTime: number = 0;

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playStep() {
    if (this.muted || !this.ctx) return;
    const now = Date.now();
    if (now - this.lastStepTime < 180) return;
    this.lastStepTime = now;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(80 + Math.random() * 20, t);
      gain.gain.setValueAtTime(0.04, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.05);
    } catch {}
  }

  playMilestone() {
    if (this.muted || !this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.12);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    } catch {}
  }
}

const synth = new TowerAudioSynth();

export default function PixelTowerScrollExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFloor, setActiveFloor] = useState<0 | 1 | 2 | 3>(0);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isInverted, setIsInverted] = useState(false);

  // Jump to specific floor
  const scrollToFloor = useCallback((floor: 0 | 1 | 2 | 3) => {
    if (!containerRef.current) return;
    synth.init();
    synth.playMilestone();
    const totalHeight = containerRef.current.scrollHeight - window.innerHeight;
    const targets = [0, totalHeight * 0.35, totalHeight * 0.62, totalHeight * 0.98];
    window.scrollTo({
      top: targets[floor],
      behavior: "smooth",
    });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Audio Toggle
  const toggleAudio = () => {
    synth.init();
    synth.muted = !synth.muted;
    setIsAudioMuted(synth.muted);
    window.dispatchEvent(new CustomEvent("portfolio-music-toggle", { detail: !synth.muted }));
  };

  // Invert Toggle
  const toggleInvert = () => {
    const next = !isInverted;
    setIsInverted(next);
    document.documentElement.classList.toggle("site-inverted", next);
  };

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const totalScroll = containerRef.current.scrollHeight - window.innerHeight;
      if (totalScroll <= 0) return;

      const currentScroll = window.scrollY;
      const progress = Math.min(1, Math.max(0, currentScroll / totalScroll));
      setScrollProgress(progress);

      // Determine active floor
      if (progress < 0.24) {
        if (activeFloor !== 0) setActiveFloor(0);
      } else if (progress < 0.50) {
        if (activeFloor !== 1) {
          setActiveFloor(1);
          synth.playMilestone();
        }
      } else if (progress < 0.72) {
        if (activeFloor !== 2) {
          setActiveFloor(2);
          synth.playMilestone();
        }
      } else {
        if (activeFloor !== 3) {
          setActiveFloor(3);
          synth.playMilestone();
        }
      }

      synth.init();
      synth.playStep();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeFloor]);

  // Compute About Me pull-up progress (0.0 to 1.0)
  // When scrollProgress goes from 0.72 -> 0.96, aboutProgress goes from 0.0 -> 1.0
  const aboutProgress = scrollProgress >= 0.72 ? Math.min(1, Math.max(0, (scrollProgress - 0.72) / 0.24)) : 0;

  // Compute Left Popups active state (STRICTLY MUTUALLY EXCLUSIVE & HIDDEN DURING ABOUT ME)
  const isEntranceActive = scrollProgress >= 0.00 && scrollProgress < 0.24 && aboutProgress === 0;
  const isReelActive = scrollProgress >= 0.26 && scrollProgress < 0.50 && aboutProgress === 0;
  const isDesignActive = scrollProgress >= 0.52 && scrollProgress < 0.72 && aboutProgress === 0;

  // HUD and Timeline fade out when About Me pulls up
  const hudOpacity = Math.max(0, 1 - aboutProgress * 2);

  // ============================================
  // RETRO 2D PIXEL CANVAS ENGINE
  // ============================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 640;
    const H = 360;
    canvas.width = W;
    canvas.height = H;

    let animId = 0;
    let tick = 0;

    const render = () => {
      animId = requestAnimationFrame(render);
      tick++;

      ctx.clearRect(0, 0, W, H);

      const p = scrollProgress; // 0.0 -> 1.0

      // Total vertical world height ~ 1400px, camera Y goes from 0 down to 1040
      const cameraY = p * 1040;

      ctx.save();
      ctx.translate(0, -cameraY);

      // ============================================
      // WORLD LAYER 1: ACT 0 - OUTSIDE TOWER (Y: 0 - 360)
      // ============================================
      ctx.fillStyle = "#05060d";
      ctx.fillRect(0, 0, W, 360);

      // Parallax mountain silhouettes
      ctx.fillStyle = "#0d0f1f";
      ctx.beginPath();
      ctx.moveTo(0, 220);
      ctx.lineTo(80, 160);
      ctx.lineTo(190, 240);
      ctx.lineTo(310, 140);
      ctx.lineTo(440, 250);
      ctx.lineTo(560, 150);
      ctx.lineTo(W, 230);
      ctx.lineTo(W, 360);
      ctx.lineTo(0, 360);
      ctx.fill();

      // Distant stars & moon
      ctx.fillStyle = "#f6d265";
      ctx.beginPath();
      ctx.arc(540, 70, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      for (let s = 0; s < 25; s++) {
        const sx = (s * 37 + (s % 3) * 11) % (W - 40);
        const sy = (s * 23) % 150;
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Stone Drawbridge Floor
      ctx.fillStyle = "#1b1c2b";
      ctx.fillRect(0, 290, W, 70);
      ctx.fillStyle = "#2d2f44";
      ctx.fillRect(0, 290, W, 6);

      // Massive Medieval Castle Gate Entrance
      ctx.fillStyle = "#151624";
      ctx.fillRect(380, 40, 260, 250);
      ctx.fillStyle = "#222438";
      ctx.fillRect(360, 20, 280, 24);
      for (let b = 360; b < W; b += 32) {
        ctx.fillStyle = "#151624";
        ctx.fillRect(b, 0, 16, 20);
      }

      // Arched Castle Entrance Doorway
      ctx.fillStyle = "#030306";
      ctx.beginPath();
      ctx.arc(500, 180, 50, Math.PI, 0);
      ctx.fillRect(450, 180, 100, 110);
      ctx.fill();

      // Entrance Torches
      const flame1 = Math.sin(tick * 0.15) * 2;
      ctx.fillStyle = "#f39c12";
      ctx.fillRect(435, 170 + flame1, 8, 10);
      ctx.fillRect(555, 170 - flame1, 8, 10);
      ctx.fillStyle = "#f1c40f";
      ctx.fillRect(437, 166 + flame1, 4, 6);
      ctx.fillRect(557, 166 - flame1, 4, 6);

      // ============================================
      // WORLD LAYER 2: ACT 1 - LEVEL 1: SHOWREEL (Y: 360 - 720)
      // ============================================
      ctx.fillStyle = "#090a14";
      ctx.fillRect(0, 360, W, 360);

      // Gothic Brick Walls
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1;
      for (let y = 380; y < 720; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // 35mm Cine Film Ribbon decorations
      ctx.fillStyle = "#121422";
      ctx.fillRect(0, 480, W, 18);
      ctx.fillStyle = "#ffffff";
      for (let f = 10; f < W; f += 24) {
        ctx.fillRect(f, 484, 10, 10);
      }

      // Central Film Projector Beam
      ctx.fillStyle = "rgba(231, 76, 60, 0.12)";
      ctx.beginPath();
      ctx.moveTo(500, 440);
      ctx.lineTo(220, 640);
      ctx.lineTo(580, 640);
      ctx.closePath();
      ctx.fill();

      // Cinema Projector Rig on Wall
      ctx.fillStyle = "#e74c3c";
      ctx.fillRect(490, 425, 26, 26);
      ctx.strokeStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(485, 420, 12, 0, Math.PI * 2);
      ctx.arc(520, 420, 12, 0, Math.PI * 2);
      ctx.stroke();

      // Stone Floor Level 1
      ctx.fillStyle = "#171926";
      ctx.fillRect(0, 650, W, 70);
      ctx.fillStyle = "#e74c3c";
      ctx.fillRect(0, 650, W, 4);

      // Downward Spiral Staircase Archway
      ctx.fillStyle = "#030306";
      ctx.fillRect(530, 560, 70, 90);

      // ============================================
      // WORLD LAYER 3: ACT 2 - LEVEL 2: GRAPHIC DESIGN (Y: 720 - 1080)
      // ============================================
      ctx.fillStyle = "#060710";
      ctx.fillRect(0, 720, W, 360);

      // Neon Matrix Grid Background
      ctx.strokeStyle = "rgba(0, 242, 254, 0.08)";
      for (let gx = 20; gx < W; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 720);
        ctx.lineTo(gx, 1080);
        ctx.stroke();
      }

      // Central Rotating Geometric Wireframe Prism
      const prismAngle = tick * 0.02;
      const prismX = 490;
      const prismY = 880;

      ctx.strokeStyle = "#00f2fe";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(prismX, prismY, 44, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#a855f7";
      ctx.strokeRect(
        prismX - 30 * Math.cos(prismAngle),
        prismY - 30 * Math.sin(prismAngle),
        60 * Math.cos(prismAngle),
        60 * Math.sin(prismAngle)
      );

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(prismX - 4, prismY - 4, 8, 8);

      // Crystal Stone Floor Level 2
      ctx.fillStyle = "#101322";
      ctx.fillRect(0, 1010, W, 70);
      ctx.fillStyle = "#00f2fe";
      ctx.fillRect(0, 1010, W, 4);

      // Downward Archway to Level 3
      ctx.fillStyle = "#030306";
      ctx.fillRect(530, 920, 70, 90);

      // ============================================
      // WORLD LAYER 4: ACT 3 - LEVEL 3: ABOUT ME EXIT BALCONY (Y: 1080 - 1440)
      // ============================================
      ctx.fillStyle = "#090916";
      ctx.fillRect(0, 1080, W, 360);

      // Starlight Kingdom Horizon
      ctx.fillStyle = "#13152a";
      ctx.beginPath();
      ctx.moveTo(0, 1260);
      ctx.lineTo(140, 1210);
      ctx.lineTo(290, 1270);
      ctx.lineTo(440, 1190);
      ctx.lineTo(W, 1260);
      ctx.lineTo(W, 1440);
      ctx.lineTo(0, 1440);
      ctx.fill();

      // Royal Exit Archway
      ctx.fillStyle = "#1b1d30";
      ctx.fillRect(0, 1090, 140, 240);
      ctx.fillStyle = "#030306";
      ctx.beginPath();
      ctx.arc(70, 1220, 42, Math.PI, 0);
      ctx.fillRect(28, 1220, 84, 110);
      ctx.fill();

      // Royal Balcony Floor
      ctx.fillStyle = "#1c1e30";
      ctx.fillRect(0, 1330, W, 70);
      ctx.fillStyle = "#a855f7";
      ctx.fillRect(0, 1330, W, 5);

      // ============================================
      // 2. ANIMATE & RENDER THE KNIGHT (SOLDIER)
      // ============================================
      let knightX = 60;
      let knightY = 250;
      let knightFacing = 1;

      if (p < 0.24) {
        // Act 0: Walks from left (x=50) towards castle gate (x=490)
        const t0 = p / 0.24;
        knightX = 50 + t0 * 440;
        knightY = 250;
        knightFacing = 1;
      } else if (p < 0.50) {
        // Act 1: Walking across Level 1 Showreel floor
        const t1 = (p - 0.24) / 0.26;
        knightX = 80 + t1 * 400;
        knightY = 610;
        knightFacing = 1;
      } else if (p < 0.72) {
        // Act 2: Walking across Level 2 Graphic Design floor
        const t2 = (p - 0.50) / 0.22;
        knightX = 80 + t2 * 400;
        knightY = 970;
        knightFacing = 1;
      } else {
        // Act 3: Emerging onto the Balcony at Tower Exit
        const t3 = (p - 0.72) / 0.28;
        knightX = 100 + t3 * 340;
        knightY = 1290;
        knightFacing = 1;
      }

      // Draw the Pixel Knight
      ctx.save();
      ctx.translate(knightX, knightY);
      if (knightFacing === -1) {
        ctx.translate(32, 0);
        ctx.scale(-1, 1);
      }

      // Walk cycle leg stride
      const walkFrame = Math.floor(tick / 6) % 4;
      const legOffset = walkFrame % 2 === 0 ? 0 : 3;

      // Crimson Plume
      ctx.fillStyle = "#e74c3c";
      ctx.fillRect(4, -8, 8, 8);
      ctx.fillRect(10, -12, 6, 6);

      // Helmet
      ctx.fillStyle = "#95a5a6";
      ctx.fillRect(6, 0, 18, 14);
      ctx.fillStyle = "#1a252f";
      ctx.fillRect(12, 4, 10, 4);

      // Armor Breastplate
      ctx.fillStyle = "#bdc3c7";
      ctx.fillRect(4, 14, 22, 18);
      ctx.fillStyle = "#7f8c8d";
      ctx.fillRect(8, 16, 14, 14);

      // Legs
      ctx.fillStyle = "#34495e";
      ctx.fillRect(6 - legOffset, 32, 6, 10);
      ctx.fillRect(18 + legOffset, 32, 6, 10);

      // Shield
      ctx.fillStyle = "#f6d265";
      ctx.fillRect(22, 14, 10, 20);
      ctx.fillStyle = "#d4ac0d";
      ctx.fillRect(24, 16, 6, 14);

      // Steel Sword
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(18, 6, 4, 20);
      ctx.fillStyle = "#f39c12";
      ctx.fillRect(16, 4, 8, 3);

      ctx.restore();

      ctx.restore(); // restore camera transform
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [scrollProgress]);

  return (
    <div ref={containerRef} className="tower-scroll-container">
      {/* Sticky Viewport Presentation */}
      <div className="tower-sticky-stage">
        {/* 2D Canvas */}
        <canvas ref={canvasRef} className="tower-pixel-canvas" />

        {/* CRT Scanlines & Vignette */}
        <div className="tower-crt-scanlines" aria-hidden="true" />
        <div className="tower-crt-vignette" aria-hidden="true" />

        {/* Top Header HUD (Fades out when About Me slides up) */}
        <header className="tower-top-hud" style={{ opacity: hudOpacity, pointerEvents: hudOpacity > 0.1 ? "auto" : "none" }}>
          <div className="hud-title-badge">
            <h1>KNIGHT TOWER OF ARYAN KAPIL</h1>
            <p>SCROLL TO DESCEND THROUGH FLOORS</p>
          </div>

          <div className="hud-controls-group">
            <button onClick={toggleAudio} className="hud-btn" aria-label="Toggle Audio">
              {isAudioMuted ? "SFX: OFF" : "SFX: ON ♫"}
            </button>
          </div>
        </header>

        {/* ============================================
            FLOOR MILESTONE POPUPS (LEFT SIDE)
            STRICTLY ISOLATED & NEVER OVERLAPPING ABOUT ME
            ============================================ */}
        <div className="floor-popup-container">
          {/* ACT 0: ENTRANCE */}
          <div className={`floor-popup-card ${isEntranceActive ? "active" : ""}`}>
            <span className="popup-tag">TOWER PORTCULLIS // 2026</span>
            <h2 className="popup-heading">ENTERING THE CITADEL</h2>
            <p className="popup-desc">
              The knight approaches the ancient fortress. Scroll downward to descend through the subterranean creative chambers.
            </p>
            <button onClick={() => scrollToFloor(1)} className="popup-action-btn">
              DESCEND TO FLOOR 1 ↓
            </button>
          </div>

          {/* ACT 1: SHOWREEL */}
          <div className={`floor-popup-card reel ${isReelActive ? "active" : ""}`}>
            <span className="popup-tag">LEVEL 01 // CINEMATOGRAPHY</span>
            <h2 className="popup-heading">01 SHOWREEL &amp; FILMS</h2>
            <p className="popup-desc">
              A repository of emotion-driven narratives, directional showreels, soundscapes, and rhythm-synced visual edits.
            </p>
            <Link href="/showreel" className="popup-action-btn">
              ENTER 01 SHOWREEL ↗
            </Link>
          </div>

          {/* ACT 2: GRAPHIC DESIGN */}
          <div className={`floor-popup-card design ${isDesignActive ? "active" : ""}`}>
            <span className="popup-tag">LEVEL 02 // 3D BRAND SYSTEMS</span>
            <h2 className="popup-heading">02 GRAPHIC DESIGN GLOBE</h2>
            <p className="popup-desc">
              58+ branding identities, high-vacuum typography, and 3D systems organized in an interactive rotating spherical cloud.
            </p>
            <Link href="/graphic-design" className="popup-action-btn">
              EXPLORE 3D GLOBE ↗
            </Link>
          </div>
        </div>

        {/* Right Side Tower Elevator Timeline (Fades out when About Me pulls up) */}
        <nav
          className="tower-elevator-timeline"
          style={{ opacity: hudOpacity, pointerEvents: hudOpacity > 0.1 ? "auto" : "none" }}
          aria-label="Floor Navigator"
        >
          <button
            onClick={() => scrollToFloor(0)}
            className={`timeline-step ${activeFloor === 0 ? "active" : ""}`}
          >
            <span className="timeline-dot" />
            <span className="timeline-label">ENTRANCE</span>
          </button>
          <button
            onClick={() => scrollToFloor(1)}
            className={`timeline-step ${activeFloor === 1 ? "active" : ""}`}
          >
            <span className="timeline-dot" />
            <span className="timeline-label">01 SHOWREEL</span>
          </button>
          <button
            onClick={() => scrollToFloor(2)}
            className={`timeline-step ${activeFloor === 2 ? "active" : ""}`}
          >
            <span className="timeline-dot" />
            <span className="timeline-label">02 GRAPHIC DESIGN</span>
          </button>
          <button
            onClick={() => scrollToFloor(3)}
            className={`timeline-step ${activeFloor === 3 ? "active" : ""}`}
          >
            <span className="timeline-dot" />
            <span className="timeline-label">03 ABOUT ME</span>
          </button>
        </nav>

        {/* Bottom Scroll Indicator (Fades out when About Me pulls up) */}
        <div className="tower-scroll-guide" style={{ opacity: hudOpacity }}>
          <span>SCROLL DOWN TO EXPLORE</span>
          <span className="scroll-arrow">▼</span>
        </div>

        {/* ============================================
            ACT 3: SCROLL-DRIVEN SLIDING ABOUT ME SHEET
            Smoothly pulls up from the bottom as you reach the tower exit!
            ============================================ */}
        <section
          className="scroll-about-sheet"
          style={{
            transform: `translateY(${(1 - aboutProgress) * 105}%)`,
            pointerEvents: aboutProgress > 0.05 ? "auto" : "none",
          }}
          aria-label="About Aryan Kapil"
        >
          <div className="scroll-about-grid">
            {/* Left Red Poster Art */}
            <div className="about-poster-box" aria-hidden="true">
              <span>DIRECTOR</span>
              <span className="outline">ARTIST</span>
              <div className="about-poster-footer">FILM / IMAGE / RHYTHM</div>
            </div>

            {/* Right Biography & Contact Information */}
            <div className="about-sheet-copy">
              <p className="about-sheet-eyebrow">ABOUT ME / 2026</p>
              <h1 className="about-sheet-name">Aryan Kapil</h1>
              <h2 className="about-sheet-role">Filmmaker, Director &amp; Visual Storyteller</h2>
              <p className="about-sheet-bio">
                Hi, I&apos;m Aryan Kapil, a visual storyteller specializing in video editing and graphic design, with experience as a Director and Cinematographer. I craft emotion-driven narratives across formats, combining strong visuals with thoughtful storytelling to create work that feels cohesive, immersive, and intentionally designed from concept to final output.
              </p>

              {/* Direct Contact Links */}
              <div className="about-sheet-contacts">
                <a href="mailto:arkapil2007251@gmail.com" className="contact-card-btn">
                  <b>EMAIL</b>
                  <span>arkapil2007251@gmail.com ↗</span>
                </a>
                <a
                  href="https://www.instagram.com/aryaaankapil/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card-btn"
                >
                  <b>INSTAGRAM</b>
                  <span>@aryaaankapil ↗</span>
                </a>
              </div>

              {/* Footer Controls */}
              <div className="about-sheet-controls">
                <button onClick={toggleInvert}>
                  {isInverted ? "INVERT: ON" : "INVERT: OFF"}
                </button>
                <button onClick={toggleAudio}>
                  {isAudioMuted ? "MUSIC: OFF" : "MUSIC: ON"}
                </button>
                <button onClick={scrollToTop} className="back-top-btn">
                  BACK TO TOP ↑
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
