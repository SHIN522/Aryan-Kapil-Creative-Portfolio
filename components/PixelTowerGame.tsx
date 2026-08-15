"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AboutMeOverlay from "./AboutMeOverlay";

// ============================================
// TYPES & CONSTANTS
// ============================================

export type TowerLevel = 1 | 2 | 3;

interface BossConfig {
  name: string;
  subtitle: string;
  maxHp: number;
  color: string;
  accentColor: string;
  portalLabel: string;
  portalRoute: string;
  lore: string;
}

const BOSS_CONFIGS: Record<TowerLevel, BossConfig> = {
  1: {
    name: "CINE-BEHEMOTH",
    subtitle: "GUARDIAN OF THE REELS",
    maxHp: 120,
    color: "#e74c3c",
    accentColor: "#f39c12",
    portalLabel: "ENTER 01 SHOWREEL ↗",
    portalRoute: "/showreel",
    lore: "Forged from 35mm film reels and optical celluloid lenses.",
  },
  2: {
    name: "VECTOR TITAN",
    subtitle: "SOVEREIGN OF 3D GEOMETRY",
    maxHp: 160,
    color: "#00f2fe",
    accentColor: "#4facfe",
    portalLabel: "ENTER 02 GRAPHIC DESIGN ↗",
    portalRoute: "/graphic-design",
    lore: "Commands neon wireframes, Fibonacci spheres, and procedural shaders.",
  },
  3: {
    name: "ASTRAL SOVEREIGN",
    subtitle: "THE CREATOR OVERLORD",
    maxHp: 200,
    color: "#a855f7",
    accentColor: "#ec4899",
    portalLabel: "OPEN 03 ABOUT ME ↗",
    portalRoute: "about",
    lore: "Ruler of the Spire Apex. Unlocks the director's narrative & legacy.",
  },
};

// ============================================
// CHIPTUNE SOUND SYNTHESIZER (Web Audio API)
// ============================================
class ChiptuneSynth {
  ctx: AudioContext | null = null;
  muted: boolean = false;

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playSlash() {
    if (this.muted || !this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(480, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.08);
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.09);
    } catch {}
  }

  playHit() {
    if (this.muted || !this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(40, t + 0.12);
      gain.gain.setValueAtTime(0.28, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.13);
    } catch {}
  }

  playJump() {
    if (this.muted || !this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(420, t + 0.1);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.11);
    } catch {}
  }

  playBossShoot() {
    if (this.muted || !this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(600, t);
      osc.frequency.linearRampToValueAtTime(200, t + 0.15);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.16);
    } catch {}
  }

  playVictory() {
    if (this.muted || !this.ctx) return;
    try {
      const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const t = this.ctx.currentTime + idx * 0.08;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.16);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    } catch {}
  }
}

const synth = new ChiptuneSynth();

// ============================================
// MAIN COMPONENT
// ============================================
export default function PixelTowerGame() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [currentLevel, setCurrentLevel] = useState<TowerLevel>(1);
  const [playerHp, setPlayerHp] = useState(5);
  const [bossHp, setBossHp] = useState(BOSS_CONFIGS[1].maxHp);
  const [isBossDefeated, setIsBossDefeated] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);

  const currentBoss = BOSS_CONFIGS[currentLevel];

  // Switch Tower Floor
  const changeFloor = useCallback((lvl: TowerLevel) => {
    setCurrentLevel(lvl);
    setBossHp(BOSS_CONFIGS[lvl].maxHp);
    setIsBossDefeated(false);
    setPlayerHp(5);
    synth.init();
  }, []);

  // Audio Toggle
  const toggleAudio = () => {
    synth.init();
    synth.muted = !synth.muted;
    setAudioMuted(synth.muted);
  };

  // Handle Portal Entrance
  const handleEnterPortal = () => {
    if (currentBoss.portalRoute === "about") {
      setAboutOpen(true);
    } else {
      router.push(currentBoss.portalRoute);
    }
  };

  // ============================================
  // GAME ENGINE CANVAS LOOP
  // ============================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Internal retro resolution (scaled crisply by CSS)
    const GAME_W = 640;
    const GAME_H = 360;
    const FLOOR_Y = 285;

    canvas.width = GAME_W;
    canvas.height = GAME_H;

    // Player State
    const player = {
      x: 80,
      y: FLOOR_Y - 42,
      vx: 0,
      vy: 0,
      w: 32,
      h: 42,
      isGrounded: true,
      facing: 1, // 1 = right, -1 = left
      isAttacking: false,
      attackCooldown: 0,
      attackFrame: 0,
      isBlocking: false,
      hurtTimer: 0,
      animTick: 0,
      walkFrame: 0,
    };

    // Boss State
    const boss = {
      x: 480,
      y: FLOOR_Y - 80,
      w: 74,
      h: 80,
      vy: 0,
      baseY: FLOOR_Y - 80,
      floatTick: 0,
      attackTimer: 0,
      state: "idle", // 'idle' | 'charging' | 'hurt' | 'dying'
      hurtTimer: 0,
      currentHp: BOSS_CONFIGS[currentLevel].maxHp,
      maxHp: BOSS_CONFIGS[currentLevel].maxHp,
    };

    // Projectiles & Particles
    interface Projectile {
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      radius: number;
    }
    const projectiles: Projectile[] = [];

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      color: string;
      size: number;
    }
    const particles: Particle[] = [];

    interface DamageNumber {
      x: number;
      y: number;
      text: string;
      color: string;
      life: number;
    }
    const damageNumbers: DamageNumber[] = [];

    // Torch Fire Particles
    const torches = [
      { x: 70, y: 140 },
      { x: 190, y: 140 },
      { x: 450, y: 140 },
      { x: 570, y: 140 },
    ];

    let portalSpawned = false;
    let screenShake = 0;

    // Key Inputs
    const keys: Record<string, boolean> = {};

    const onKeyDown = (e: KeyboardEvent) => {
      synth.init();
      keys[e.code] = true;

      // Jump
      if ((e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") && player.isGrounded) {
        player.vy = -9.2;
        player.isGrounded = false;
        synth.playJump();
      }

      // Attack
      if ((e.code === "KeyJ" || e.code === "KeyZ" || e.code === "KeyF") && player.attackCooldown <= 0) {
        player.isAttacking = true;
        player.attackCooldown = 18;
        player.attackFrame = 8;
        synth.playSlash();
      }

      // Block
      if (e.code === "KeyK" || e.code === "KeyX" || e.code === "ShiftLeft") {
        player.isBlocking = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
      if (e.code === "KeyK" || e.code === "KeyX" || e.code === "ShiftLeft") {
        player.isBlocking = false;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    // Mobile Gamepad Listeners via custom events
    const onMobileControl = (e: Event) => {
      const { action, state } = (e as CustomEvent<{ action: string; state: boolean }>).detail;
      synth.init();
      if (action === "left") keys["ArrowLeft"] = state;
      if (action === "right") keys["ArrowRight"] = state;
      if (action === "jump" && state && player.isGrounded) {
        player.vy = -9.2;
        player.isGrounded = false;
        synth.playJump();
      }
      if (action === "attack" && state && player.attackCooldown <= 0) {
        player.isAttacking = true;
        player.attackCooldown = 18;
        player.attackFrame = 8;
        synth.playSlash();
      }
    };
    window.addEventListener("pixel-mobile-control", onMobileControl);

    let animationId = 0;

    // ============================================
    // MAIN GAME LOOP (60 FPS)
    // ============================================
    const loop = () => {
      animationId = requestAnimationFrame(loop);

      // 1. UPDATE PLAYER
      if (keys["ArrowLeft"] || keys["KeyA"]) {
        player.vx = -3.2;
        player.facing = -1;
        player.animTick++;
        if (player.animTick % 6 === 0) player.walkFrame = (player.walkFrame + 1) % 4;
      } else if (keys["ArrowRight"] || keys["KeyD"]) {
        player.vx = 3.2;
        player.facing = 1;
        player.animTick++;
        if (player.animTick % 6 === 0) player.walkFrame = (player.walkFrame + 1) % 4;
      } else {
        player.vx *= 0.7;
        player.walkFrame = 0;
      }

      // Gravity & Floor Collision
      player.vy += 0.48;
      player.x += player.vx;
      player.y += player.vy;

      if (player.x < 16) player.x = 16;
      if (player.x > GAME_W - player.w - 16) player.x = GAME_W - player.w - 16;

      if (player.y >= FLOOR_Y - player.h) {
        player.y = FLOOR_Y - player.h;
        player.vy = 0;
        player.isGrounded = true;
      }

      if (player.attackCooldown > 0) player.attackCooldown--;
      if (player.attackFrame > 0) {
        player.attackFrame--;
        if (player.attackFrame === 0) player.isAttacking = false;
      }
      if (player.hurtTimer > 0) player.hurtTimer--;

      // 2. SWORD ATTACK HIT DETECTION ON BOSS
      if (player.isAttacking && player.attackFrame === 6 && boss.currentHp > 0) {
        // Hitbox in front of knight
        const swordHitX = player.facing === 1 ? player.x + player.w : player.x - 38;
        const swordHitW = 42;
        const swordHitY = player.y - 10;
        const swordHitH = player.h + 20;

        if (
          swordHitX < boss.x + boss.w &&
          swordHitX + swordHitW > boss.x &&
          swordHitY < boss.y + boss.h &&
          swordHitY + swordHitH > boss.y
        ) {
          // Boss hit!
          const isCrit = Math.random() > 0.65;
          const damage = isCrit ? 36 : 22;
          boss.currentHp = Math.max(0, boss.currentHp - damage);
          boss.hurtTimer = 14;
          screenShake = 6;
          synth.playHit();

          setBossHp(boss.currentHp);

          // Damage Number
          damageNumbers.push({
            x: boss.x + boss.w / 2 + (Math.random() * 20 - 10),
            y: boss.y + 10,
            text: isCrit ? `CRIT! -${damage}` : `-${damage}`,
            color: isCrit ? "#f6d265" : "#ff4757",
            life: 30,
          });

          // Blood / Spark Particles
          for (let p = 0; p < 10; p++) {
            particles.push({
              x: boss.x + boss.w / 2,
              y: boss.y + boss.h / 2,
              vx: (Math.random() - 0.5) * 6,
              vy: (Math.random() - 0.7) * 5,
              life: 20,
              maxLife: 20,
              color: isCrit ? "#f6d265" : BOSS_CONFIGS[currentLevel].color,
              size: Math.random() * 3 + 2,
            });
          }

          if (boss.currentHp <= 0 && !portalSpawned) {
            portalSpawned = true;
            setIsBossDefeated(true);
            synth.playVictory();
            // Victory fireworks
            for (let v = 0; v < 40; v++) {
              particles.push({
                x: 320 + (Math.random() - 0.5) * 100,
                y: 160 + (Math.random() - 0.5) * 80,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                life: 45,
                maxLife: 45,
                color: ["#f6d265", "#00f2fe", "#e74c3c", "#a855f7"][Math.floor(Math.random() * 4)],
                size: 3,
              });
            }
          }
        }
      }

      // 3. BOSS AI & ATTACKS
      if (boss.currentHp > 0) {
        boss.floatTick += 0.05;
        boss.y = boss.baseY + Math.sin(boss.floatTick) * 8;
        if (boss.hurtTimer > 0) boss.hurtTimer--;

        boss.attackTimer++;
        if (boss.attackTimer % 110 === 0) {
          // Boss fires projectile towards player
          synth.playBossShoot();
          const angle = Math.atan2(player.y - boss.y, player.x - boss.x);
          projectiles.push({
            x: boss.x + 10,
            y: boss.y + boss.h / 2,
            vx: Math.cos(angle) * 3.5,
            vy: Math.sin(angle) * 3.5,
            color: BOSS_CONFIGS[currentLevel].color,
            radius: 5,
          });
        }
      }

      // 4. UPDATE PROJECTILES
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const pr = projectiles[i];
        pr.x += pr.vx;
        pr.y += pr.vy;

        // Collision with player
        if (
          pr.x > player.x &&
          pr.x < player.x + player.w &&
          pr.y > player.y &&
          pr.y < player.y + player.h
        ) {
          if (!player.isBlocking && player.hurtTimer <= 0) {
            player.hurtTimer = 24;
            setPlayerHp((prev) => Math.max(1, prev - 1));
            screenShake = 4;
            synth.playHit();
          }
          projectiles.splice(i, 1);
          continue;
        }

        // Out of bounds
        if (pr.x < 0 || pr.x > GAME_W || pr.y < 0 || pr.y > GAME_H) {
          projectiles.splice(i, 1);
        }
      }

      // 5. UPDATE PARTICLES & DAMAGE NUMBERS
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        if (p.life <= 0) particles.splice(i, 1);
      }

      for (let i = damageNumbers.length - 1; i >= 0; i--) {
        const d = damageNumbers[i];
        d.y -= 0.6;
        d.life--;
        if (d.life <= 0) damageNumbers.splice(i, 1);
      }

      // ============================================
      // DRAWING ROUTINES (Pixel Art)
      // ============================================
      ctx.save();
      if (screenShake > 0) {
        ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
        screenShake *= 0.88;
        if (screenShake < 0.2) screenShake = 0;
      }

      // Background Sky & Gothic Castle Bricks
      ctx.fillStyle = "#080811";
      ctx.fillRect(0, 0, GAME_W, GAME_H);

      // Gothic Arched Windows with Starry Sky
      for (let w = 120; w <= 520; w += 160) {
        ctx.fillStyle = "#121426";
        ctx.fillRect(w - 24, 60, 48, 90);
        ctx.beginPath();
        ctx.arc(w, 60, 24, Math.PI, 0);
        ctx.fill();

        // Moonlight stars
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(w - 8, 55, 2, 2);
        ctx.fillRect(w + 10, 75, 2, 2);
        ctx.fillRect(w - 14, 95, 2, 2);
      }

      // Stone Wall Brick Grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.lineWidth = 1;
      for (let y = 30; y < FLOOR_Y; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(GAME_W, y);
        ctx.stroke();
      }
      for (let x = 20; x < GAME_W; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, FLOOR_Y);
        ctx.stroke();
      }

      // Floor Cobblestones
      ctx.fillStyle = "#171824";
      ctx.fillRect(0, FLOOR_Y, GAME_W, GAME_H - FLOOR_Y);
      ctx.fillStyle = "#2a2b3d";
      ctx.fillRect(0, FLOOR_Y, GAME_W, 4);

      // Animated Torches
      torches.forEach((t) => {
        // Torch sconce
        ctx.fillStyle = "#575870";
        ctx.fillRect(t.x - 3, t.y, 6, 12);
        ctx.fillStyle = "#2c2d3d";
        ctx.fillRect(t.x - 5, t.y + 10, 10, 3);

        // Flickering fire flame
        const flameOffset = Math.sin(Date.now() * 0.015 + t.x) * 2;
        ctx.fillStyle = "#f39c12";
        ctx.fillRect(t.x - 4, t.y - 8 + flameOffset, 8, 8);
        ctx.fillStyle = "#f1c40f";
        ctx.fillRect(t.x - 2, t.y - 12 + flameOffset, 4, 6);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(t.x - 1, t.y - 10 + flameOffset, 2, 2);
      });

      // Royal Crest Banner in Center
      ctx.fillStyle = BOSS_CONFIGS[currentLevel].color;
      ctx.fillRect(GAME_W / 2 - 28, 48, 56, 75);
      ctx.fillStyle = "#ffffff";
      ctx.font = "8px 'Press Start 2P', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`LVL 0${currentLevel}`, GAME_W / 2, 85);

      // 6. DRAW VICTORY PORTAL (If Boss Defeated)
      if (portalSpawned) {
        const portalX = 320;
        const portalY = FLOOR_Y - 55;
        const portalGlow = Math.sin(Date.now() * 0.008) * 4;

        // Outer Portal Ring
        ctx.strokeStyle = BOSS_CONFIGS[currentLevel].color;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(portalX, portalY, 32 + portalGlow, 52 + portalGlow, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Inner Void Vortex
        ctx.fillStyle = "#0c0d1c";
        ctx.beginPath();
        ctx.ellipse(portalX, portalY, 28, 48, 0, 0, Math.PI * 2);
        ctx.fill();

        // Portal Runic Sparkles
        ctx.fillStyle = "#f6d265";
        ctx.fillRect(portalX - 10 + Math.sin(Date.now() * 0.01) * 12, portalY - 20, 3, 3);
        ctx.fillRect(portalX + 8 + Math.cos(Date.now() * 0.01) * 12, portalY + 15, 3, 3);

        ctx.fillStyle = "#ffffff";
        ctx.font = "7px 'Press Start 2P', monospace";
        ctx.textAlign = "center";
        ctx.fillText("PORTAL READY", portalX, portalY - 60);
      }

      // 7. DRAW BOSS
      if (boss.currentHp > 0) {
        ctx.save();
        ctx.translate(boss.x, boss.y);

        // Flash white on hit
        if (boss.hurtTimer > 0) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, boss.w, boss.h);
        } else {
          // Boss 1: Cine-Dragon Behemoth
          if (currentLevel === 1) {
            ctx.fillStyle = "#c0392b";
            ctx.fillRect(10, 16, 54, 48); // Body
            ctx.fillStyle = "#e74c3c";
            ctx.fillRect(18, 0, 38, 22); // Head
            ctx.fillStyle = "#f1c40f";
            ctx.fillRect(24, 6, 6, 6); // Glowing Lens Eye
            ctx.fillRect(44, 6, 6, 6);

            // Film Reel Wings / Shoulders
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(6, 24, 16, 0, Math.PI * 2);
            ctx.arc(68, 24, 16, 0, Math.PI * 2);
            ctx.stroke();
          }
          // Boss 2: Vector Titan (Prismatic Golem)
          else if (currentLevel === 2) {
            ctx.fillStyle = "#00f2fe";
            ctx.fillRect(14, 12, 46, 54);
            ctx.strokeStyle = "#4facfe";
            ctx.lineWidth = 3;
            ctx.strokeRect(8, 6, 58, 66);
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(28, 24, 18, 8); // Core Visor
          }
          // Boss 3: Astral Sovereign
          else {
            ctx.fillStyle = "#8b5cf6";
            ctx.fillRect(12, 14, 50, 56);
            ctx.fillStyle = "#f6d265";
            ctx.fillRect(18, 0, 38, 12); // Gold Crown
            ctx.fillStyle = "#ec4899";
            ctx.fillRect(26, 22, 8, 8); // Astral Eye
            ctx.fillRect(40, 22, 8, 8);
          }
        }
        ctx.restore();
      }

      // 8. DRAW KNIGHT (SOLDIER)
      ctx.save();
      ctx.translate(player.x, player.y);
      if (player.facing === -1) {
        ctx.translate(player.w, 0);
        ctx.scale(-1, 1);
      }

      // Hurt blink
      if (player.hurtTimer % 4 < 2) {
        // Helmet Plume (Crimson feather)
        ctx.fillStyle = "#e74c3c";
        ctx.fillRect(4, -8, 8, 8);
        ctx.fillRect(10, -12, 6, 6);

        // Steel Knight Helmet
        ctx.fillStyle = "#95a5a6";
        ctx.fillRect(6, 0, 18, 14);
        ctx.fillStyle = "#2c3e50";
        ctx.fillRect(12, 4, 10, 4); // Helmet Visor Slit

        // Silver Breastplate Armor
        ctx.fillStyle = "#bdc3c7";
        ctx.fillRect(4, 14, 22, 18);
        ctx.fillStyle = "#7f8c8d";
        ctx.fillRect(8, 16, 14, 14);

        // Legs (Walking animation frame)
        ctx.fillStyle = "#34495e";
        const legShift = player.walkFrame % 2 === 0 ? 0 : 3;
        ctx.fillRect(6 - legShift, 32, 6, 10);
        ctx.fillRect(18 + legShift, 32, 6, 10);

        // Shield (When blocking)
        if (player.isBlocking) {
          ctx.fillStyle = "#f1c40f";
          ctx.fillRect(24, 8, 12, 26);
          ctx.fillStyle = "#e67e22";
          ctx.fillRect(26, 12, 8, 18);
        }

        // Glowing Steel Sword (With Swing Slash Arc)
        if (player.isAttacking) {
          ctx.fillStyle = "#ecf0f1";
          ctx.fillRect(24, 4, 24, 6); // Extended blade
          ctx.fillStyle = "#f1c40f";
          ctx.fillRect(20, 3, 4, 8); // Hilt

          // Glowing Slash Arc Trail
          ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(28, 8, 22, -0.6, 0.9);
          ctx.stroke();
        } else {
          // Sword Sheathed / Idle
          ctx.fillStyle = "#ecf0f1";
          ctx.fillRect(22, 12, 4, 18);
          ctx.fillStyle = "#f1c40f";
          ctx.fillRect(20, 10, 8, 3);
        }
      }
      ctx.restore();

      // 9. DRAW PROJECTILES & PARTICLES
      projectiles.forEach((pr) => {
        ctx.fillStyle = pr.color;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      particles.forEach((p) => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life / p.maxLife;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        ctx.globalAlpha = 1;
      });

      // 10. DRAW FLOATING DAMAGE NUMBERS
      damageNumbers.forEach((d) => {
        ctx.fillStyle = d.color;
        ctx.font = "bold 9px 'Press Start 2P', monospace";
        ctx.textAlign = "center";
        ctx.fillText(d.text, d.x, d.y);
      });

      ctx.restore();
    };

    loop();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("pixel-mobile-control", onMobileControl);
    };
  }, [currentLevel]);

  return (
    <div className="pixel-tower-wrapper">
      {/* 2D Retro Canvas */}
      <canvas ref={canvasRef} className="pixel-canvas" />

      {/* CRT Scanline & Screen Vignette */}
      <div className="crt-overlay" aria-hidden="true" />
      <div className="crt-vignette" aria-hidden="true" />

      {/* Top Retro HUD: Player Stats & Floor Selector */}
      <header className="pixel-top-hud">
        <div className="hud-player-stats">
          <p className="knight-title">KNIGHT ARYAN</p>
          <div className="health-hearts">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={`heart-icon ${i >= playerHp ? "lost" : ""}`}>
                ♥
              </span>
            ))}
          </div>
        </div>

        {/* Floor Quick Elevator / Level Switcher */}
        <nav className="floor-selector-bar" aria-label="Tower Floor Navigation">
          <button
            onClick={() => changeFloor(1)}
            className={`floor-btn ${currentLevel === 1 ? "active" : ""}`}
          >
            <span>LVL 1:</span> SHOWREEL
          </button>
          <button
            onClick={() => changeFloor(2)}
            className={`floor-btn ${currentLevel === 2 ? "active" : ""}`}
          >
            <span>LVL 2:</span> GRAPHIC DESIGN
          </button>
          <button
            onClick={() => changeFloor(3)}
            className={`floor-btn ${currentLevel === 3 ? "active" : ""}`}
          >
            <span>LVL 3:</span> ABOUT ME
          </button>
        </nav>

        <div className="hud-actions">
          <button onClick={toggleAudio} className="arcade-btn" aria-label="Toggle Sound">
            {audioMuted ? "SFX: OFF" : "SFX: ON ♫"}
          </button>
          <button
            onClick={() => changeFloor(currentLevel)}
            className="arcade-btn"
            aria-label="Reset Boss"
          >
            REMATCH ↻
          </button>
        </div>
      </header>

      {/* Boss Health Bar Banner */}
      <div className="boss-banner-hud">
        <span className="boss-name-label">{currentBoss.name}</span>
        <div className="boss-bar-track">
          <div
            className="boss-bar-fill"
            style={{
              width: `${(bossHp / currentBoss.maxHp) * 100}%`,
              background: currentBoss.color,
            }}
          />
        </div>
        <span className="boss-subtext">{currentBoss.subtitle}</span>
      </div>

      {/* Victory Portal Dialog (Triggered on Boss Defeat) */}
      {isBossDefeated && (
        <div className="victory-portal-overlay">
          <h2 className="victory-title">★ BOSS DEFEATED ★</h2>
          <p className="victory-desc">{currentBoss.lore}</p>
          <div className="portal-action-group">
            <button onClick={handleEnterPortal} className="portal-enter-btn">
              {currentBoss.portalLabel}
            </button>
            <button
              onClick={() => setIsBossDefeated(false)}
              className="portal-dismiss-btn"
            >
              KEEP ROAMING
            </button>
          </div>
        </div>
      )}

      {/* Bottom Arcade Controls & Legend */}
      <footer className="pixel-bottom-guide">
        <span>
          MOVE: <span className="key-pill">A / D</span> or <span className="key-pill">← →</span>
        </span>
        <span>
          ATTACK: <span className="key-pill">J / Z</span> | JUMP: <span className="key-pill">SPACE / W</span>
        </span>
        <span>
          BLOCK: <span className="key-pill">K / SHIFT</span>
        </span>
      </footer>

      {/* On-Screen Mobile Gamepad Controls */}
      <div className="mobile-gamepad">
        <div className="dpad-cluster">
          <button
            className="pad-btn"
            onTouchStart={() => window.dispatchEvent(new CustomEvent("pixel-mobile-control", { detail: { action: "left", state: true } }))}
            onTouchEnd={() => window.dispatchEvent(new CustomEvent("pixel-mobile-control", { detail: { action: "left", state: false } }))}
          >
            ◄
          </button>
          <button
            className="pad-btn"
            onTouchStart={() => window.dispatchEvent(new CustomEvent("pixel-mobile-control", { detail: { action: "right", state: true } }))}
            onTouchEnd={() => window.dispatchEvent(new CustomEvent("pixel-mobile-control", { detail: { action: "right", state: false } }))}
          >
            ►
          </button>
        </div>
        <div className="action-cluster">
          <button
            className="pad-btn action-jump"
            onTouchStart={() => window.dispatchEvent(new CustomEvent("pixel-mobile-control", { detail: { action: "jump", state: true } }))}
          >
            ▲
          </button>
          <button
            className="pad-btn action-attack"
            onTouchStart={() => window.dispatchEvent(new CustomEvent("pixel-mobile-control", { detail: { action: "attack", state: true } }))}
          >
            ⚔
          </button>
        </div>
      </div>

      {/* About Me Overlay Chamber (For Level 3) */}
      {aboutOpen && <AboutMeOverlay close={() => setAboutOpen(false)} />}
    </div>
  );
}
