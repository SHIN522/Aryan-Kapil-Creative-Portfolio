"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import * as THREE from "three";
import LogGradedSlider from "./LogGradedSlider";

export interface ShowcaseProject {
  id: string;
  title: string;
  category: "editing" | "videography";
  categoryLabel: string;
  role: string;
  year: string;
  award?: string;
  duration?: string;
  description: string;
  mediaType: "video" | "image";
  mediaSrc: string;
  posterSrc: string;
}

const EDITING_WORKS: ShowcaseProject[] = [
  {
    id: "identity_crisis",
    title: "Identity Crisis",
    category: "editing",
    categoryLabel: "Video Editing",
    role: "Director & Lead Editor",
    year: "2025",
    award: "Official Selection",
    duration: "1:45",
    description: "Fast-paced visual montage exploring rhythm-driven kinetic pacing and audio-visual synchronization.",
    mediaType: "video",
    mediaSrc: "/videos/showreel.mp4",
    posterSrc: "/graphic-designs/full_size(tv banner).png",
  },
  {
    id: "kalakriti_symphony",
    title: "Rearview",
    category: "editing",
    categoryLabel: "Video Editing",
    role: "Lead Editor & Co-Director",
    year: "2024",
    award: "Kalakriti 4.0 Best Film & Best Editor",
    duration: "8:15",
    description: "Narrative drama exploring psychological tension. Won Overall Best Film and Best Editor.",
    mediaType: "image",
    mediaSrc: "/graphic-designs/team-symphony.png",
    posterSrc: "/graphic-designs/team-symphony.png",
  },
  {
    id: "social_anxiety",
    title: "Social Anxiety",
    category: "editing",
    categoryLabel: "Video Editing",
    role: "Lead Editor & Writer",
    year: "2025",
    award: "Official Festival Selection",
    duration: "4:20",
    description: "Intimate short film on sensory overload, internal dialogue, and spatial isolation.",
    mediaType: "image",
    mediaSrc: "/graphic-designs/social-anxiety.jpg",
    posterSrc: "/graphic-designs/social-anxiety.jpg",
  },
  {
    id: "music_video_cuts",
    title: "Kinetic Montage & Music Video",
    category: "editing",
    categoryLabel: "Video Editing",
    role: "Editor & Colorist",
    year: "2024",
    duration: "3:30",
    description: "Commercial music video cuts featuring seamless beat cuts and dynamic speed ramping.",
    mediaType: "image",
    mediaSrc: "/graphic-designs/Aryan_3XL.png",
    posterSrc: "/graphic-designs/Aryan_3XL.png",
  },
];

const VIDEOGRAPHY_WORKS: ShowcaseProject[] = [
  {
    id: "kalakriti_tubelight",
    title: "Ek Kadam Door",
    category: "videography",
    categoryLabel: "Cinematography",
    role: "Director of Photography & Director",
    year: "2024",
    award: "Kalakriti 4.0 Best Cinematography",
    duration: "7:40",
    description: "Atmospheric low-light cinematography, intimate camera blocking, and nuanced natural lighting.",
    mediaType: "image",
    mediaSrc: "/graphic-designs/team-tubelight.jpg",
    posterSrc: "/graphic-designs/team-tubelight.jpg",
  },
  {
    id: "anamorphic_frames",
    title: "Anamorphic Frames & Lighting Studies",
    category: "videography",
    categoryLabel: "Cinematography",
    role: "Cinematographer",
    year: "2024",
    duration: "Visual Study",
    description: "Wide 2.39:1 aspect ratio framing, optical horizontal flares, and high dynamic range capture.",
    mediaType: "image",
    mediaSrc: "/graphic-designs/full_size(tv banner).png",
    posterSrc: "/graphic-designs/full_size(tv banner).png",
  },
  {
    id: "mosaic_stage_visuals",
    title: "Mosaic Stage Productions",
    category: "videography",
    categoryLabel: "Videography",
    role: "Visual Director & Camera Operator",
    year: "2024",
    duration: "Live Production",
    description: "Multi-camera live theatrical documentation with dramatic spotlight tracking.",
    mediaType: "image",
    mediaSrc: "/graphic-designs/Mosaic Members Post (Instagram Post (45)).png",
    posterSrc: "/graphic-designs/Mosaic Members Post (Instagram Post (45)).png",
  },
  {
    id: "farz_visual_identity",
    title: "Farz Key Visuals & Editorial",
    category: "videography",
    categoryLabel: "Visual Direction",
    role: "Creative Director",
    year: "2024",
    duration: "Studio Production",
    description: "Studio portraiture, controlled key lighting, and bold color temperature separation.",
    mediaType: "image",
    mediaSrc: "/graphic-designs/farz(jpg).png",
    posterSrc: "/graphic-designs/farz(jpg).png",
  },
];

const ALL_WORKS = [...EDITING_WORKS, ...VIDEOGRAPHY_WORKS];

// GLSL Shaders for PSP Screen with CRT Scanlines & Dissolution
const vertexShader = `
  varying vec2 vUv;
  uniform float uDissolve;
  void main() {
    vUv = uv;
    vec3 pos = position;
    if (uDissolve > 0.0) {
      float bounce = sin(uDissolve * 3.14159) * 0.15;
      pos *= (1.0 - uDissolve * 0.95 + bounce);
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform float uTime;
  uniform float uWarp;
  uniform float uDissolve;

  float rand(vec2 co) {
    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv;

    if (uDissolve > 0.01) {
      float pixelSize = mix(240.0, 24.0, uDissolve);
      uv = (floor(uv * pixelSize) + 0.5) / pixelSize;
      float noiseVal = rand(floor(vUv * 48.0));
      if (noiseVal < uDissolve * 1.3) {
        discard;
      }
    }

    vec2 c = uv - 0.5;
    float r2 = dot(c, c);
    uv = 0.5 + c * (1.0 + 0.032 * r2);
    uv.x += uWarp * sin(uv.y * 28.0 + uTime * 30.0) * 0.025;

    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) {
      gl_FragColor = vec4(0.005, 0.008, 0.013, 1.0);
      return;
    }

    vec2 q = (floor(uv * vec2(240.0, 136.0)) + 0.5) / vec2(240.0, 136.0);
    float ab = 0.0015 + 0.0025 * r2;
    vec3 col = vec3(
      texture2D(uTex, q + vec2(ab, 0.0)).r,
      texture2D(uTex, q).g,
      texture2D(uTex, q - vec2(ab, 0.0)).b
    );

    col *= 0.93 + 0.07 * cos(uv.y * 136.0 * 6.28318);
    col += 0.025 * pow(1.0 - uv.y, 3.0);
    col *= 1.0 - 0.30 * pow(r2 * 1.55, 1.6);

    if (uDissolve > 0.0) {
      col += vec3(0.2, 0.9, 1.0) * uDissolve * 0.8;
      col *= (1.0 - uDissolve);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

function faceViewer(model: THREE.Object3D, screen: THREE.Mesh) {
  const geometry = screen.geometry;
  const position = geometry.getAttribute("position");
  if (!position || position.count < 3) return;
  const a = new THREE.Vector3().fromBufferAttribute(position, 0);
  const b = new THREE.Vector3().fromBufferAttribute(position, 1);
  const c = new THREE.Vector3().fromBufferAttribute(position, 2);
  const normal = new THREE.Vector3().crossVectors(c.sub(b), a.sub(b)).normalize();
  screen.updateMatrixWorld(true);
  normal.applyMatrix3(new THREE.Matrix3().getNormalMatrix(screen.matrixWorld)).normalize();
  if (normal.z < 0) normal.negate();
  model.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(normal, new THREE.Vector3(0, 0, 1)));
}

export default function Showreel() {
  const mountRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const theaterVideoRef = useRef<HTMLVideoElement | null>(null);

  // Playback States
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isTheaterFullscreen, setIsTheaterFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(1);
  const [isDissolved, setIsDissolved] = useState(false);
  const [selectedWork, setSelectedWork] = useState<ShowcaseProject | null>(null);

  // Filter tab ("editing" | "videography" | "all")
  const [activeTab, setActiveTab] = useState<"editing" | "videography" | "all">("editing");

  // Water / Liquid Fill 5-Second Countdown State
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [countdownSeconds, setCountdownSeconds] = useState(5);
  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownSecIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Check URL query on mount for direct deep-linking to Work Archive
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("view") === "archive" || window.location.hash === "#works") {
        setIsDissolved(true);
      }
    }
  }, []);

  const toggleTheaterFullscreen = useCallback(() => {
    setIsTheaterFullscreen((prev) => !prev);
  }, []);

  // Synchronize playback between 3D PSP texture video and Fullscreen Cinema Video
  useEffect(() => {
    if (isTheaterFullscreen) {
      if (theaterVideoRef.current && videoRef.current) {
        theaterVideoRef.current.currentTime = videoRef.current.currentTime;
        theaterVideoRef.current.muted = isMuted;
        videoRef.current.pause();
        const p = theaterVideoRef.current.play();
        if (p !== undefined) {
          p.then(() => setIsPlaying(true)).catch(() => {
            if (theaterVideoRef.current) {
              theaterVideoRef.current.muted = true;
              theaterVideoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
            }
          });
        }
      }
    } else {
      if (theaterVideoRef.current && videoRef.current) {
        videoRef.current.currentTime = theaterVideoRef.current.currentTime;
        videoRef.current.muted = isMuted;
        theaterVideoRef.current.pause();
        const p = videoRef.current.play();
        if (p !== undefined) {
          p.then(() => setIsPlaying(true)).catch(() => {});
        }
      }
    }
  }, [isTheaterFullscreen, isMuted]);

  const dissolveToWorks = useCallback(() => {
    if (countdownTimerRef.current) {
      clearTimeout(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    if (countdownSecIntervalRef.current) {
      clearInterval(countdownSecIntervalRef.current);
      countdownSecIntervalRef.current = null;
    }
    setIsCountdownActive(false);
    setIsTheaterFullscreen(false);
    setIsDissolved(true);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (theaterVideoRef.current) {
      theaterVideoRef.current.pause();
    }
  }, []);

  const start5SecCountdown = useCallback(() => {
    if (isDissolved) return;
    setIsCountdownActive(true);
    setCountdownSeconds(5);

    if (countdownTimerRef.current) clearTimeout(countdownTimerRef.current);
    if (countdownSecIntervalRef.current) clearInterval(countdownSecIntervalRef.current);

    // Update remaining seconds display
    let remaining = 5;
    countdownSecIntervalRef.current = setInterval(() => {
      remaining -= 1;
      setCountdownSeconds(Math.max(0, remaining));
      if (remaining <= 0) {
        clearInterval(countdownSecIntervalRef.current!);
      }
    }, 1000);

    countdownTimerRef.current = setTimeout(() => {
      dissolveToWorks();
    }, 5000);
  }, [isDissolved, dissolveToWorks]);

  const togglePlay = useCallback(() => {
    const v = isTheaterFullscreen ? theaterVideoRef.current : videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  }, [isTheaterFullscreen]);

  const skipSeconds = useCallback((sec: number) => {
    const v = isTheaterFullscreen ? theaterVideoRef.current : videoRef.current;
    if (!v) return;
    const newTime = Math.max(0, Math.min(v.duration || 1, v.currentTime + sec));
    v.currentTime = newTime;
    setCurrentTime(newTime);
  }, [isTheaterFullscreen]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) videoRef.current.muted = next;
      if (theaterVideoRef.current) theaterVideoRef.current.muted = next;
      return next;
    });
  }, []);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) videoRef.current.currentTime = time;
    if (theaterVideoRef.current) theaterVideoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const formatTime = (timeInSec: number) => {
    const min = Math.floor(timeInSec / 60);
    const sec = Math.floor(timeInSec % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedWork) {
        if (e.key === "Escape") setSelectedWork(null);
        return;
      }
      if (e.key === "Escape" && isTheaterFullscreen) {
        toggleTheaterFullscreen();
        return;
      }
      if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "ArrowRight") {
        skipSeconds(10);
      } else if (e.key === "ArrowLeft") {
        skipSeconds(-10);
      } else if (e.key === "m" || e.key === "M") {
        toggleMute();
      } else if (e.key === "f" || e.key === "F") {
        toggleTheaterFullscreen();
      } else if (e.key === "Enter" && isCountdownActive) {
        dissolveToWorks();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [togglePlay, skipSeconds, toggleMute, toggleTheaterFullscreen, isTheaterFullscreen, selectedWork, isCountdownActive, dissolveToWorks]);

  // Three.js PSP Scene & Particle Dissolution Loop
  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;

    let raf = 0;
    let dragging = false;
    let last = { x: 0, y: 0 };
    let vx = 0;
    let vy = 0;
    let warp = 0;
    let dissolveProgress = 0;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, host.clientWidth / host.clientHeight, 0.1, 400);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(host.clientWidth, host.clientHeight), 0.22, 0.25, 0.88));
    composer.addPass(new OutputPass());

    scene.add(new THREE.HemisphereLight("#2a3a4d", "#05070a", 0.55));
    [
      ["#bcd4e8", 0.85, -8, 9, 12],
      ["#7fe3ff", 1.15, 11, 4, -9],
      ["#ff2e7e", 0.75, -12, -5, -7],
    ].forEach(([color, intensity, x, y, z]) => {
      const light = new THREE.DirectionalLight(color as string, intensity as number);
      light.position.set(x as number, y as number, z as number);
      scene.add(light);
    });

    const video = document.createElement("video");
    video.src = "/videos/showreel.mp4";
    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.loop = false;
    video.playsInline = true;
    video.preload = "auto";
    videoRef.current = video;

    video.addEventListener("play", () => setIsPlaying(true));
    video.addEventListener("pause", () => setIsPlaying(false));
    video.addEventListener("playing", () => setIsPlaying(true));
    video.addEventListener("loadedmetadata", () => {
      setDuration(video.duration || 1);
    });
    video.addEventListener("timeupdate", () => {
      setCurrentTime(video.currentTime);
      if (video.duration && video.currentTime >= video.duration - 0.3) {
        start5SecCountdown();
      }
    });
    video.addEventListener("ended", () => {
      setIsPlaying(false);
      start5SecCountdown();
    });

    video.play().catch(() => {});

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    const screenMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTex: { value: texture },
        uTime: { value: 0 },
        uWarp: { value: 0 },
        uDissolve: { value: 0 },
      },
      vertexShader,
      fragmentShader,
    });

    let consoleRoot: THREE.Group | undefined;
    let modelMaxDim = 12.8;

    const applyAdaptiveLayout = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      const aspect = w / h;

      if (aspect < 0.88) {
        const targetHFovRad = THREE.MathUtils.degToRad(32);
        const requiredVFov = 2 * Math.atan(Math.tan(targetHFovRad / 2) / aspect) * (180 / Math.PI);
        camera.fov = Math.min(requiredVFov, 52);
        camera.position.z = 9.8;
        if (consoleRoot) {
          consoleRoot.position.set(0, 0.75, 0);
          consoleRoot.scale.setScalar(7.8 / modelMaxDim);
        }
      } else {
        camera.fov = 30;
        camera.position.z = 8.6;
        if (consoleRoot) {
          consoleRoot.position.set(0, 0.4, 0);
          consoleRoot.scale.setScalar(11.0 / modelMaxDim);
        }
      }

      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };

    const loader = new GLTFLoader();
    loader.load("/models/psp.glb", (gltf) => {
      consoleRoot = new THREE.Group();
      const bounds = new THREE.Box3().setFromObject(gltf.scene);
      const size = bounds.getSize(new THREE.Vector3());
      const center = bounds.getCenter(new THREE.Vector3());
      modelMaxDim = Math.max(size.x, size.y, size.z);
      gltf.scene.position.sub(center);

      let primaryScreen: THREE.Mesh | undefined;
      gltf.scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        const name = object.name.toLowerCase();
        if (name.includes("ground")) object.visible = false;
        if (name.includes("screen")) {
          object.material = screenMaterial;
          if (!primaryScreen || name.includes("screen_low")) primaryScreen = object;
        }
      });

      if (primaryScreen) faceViewer(gltf.scene, primaryScreen);
      consoleRoot.rotation.z = 0.1;
      consoleRoot.add(gltf.scene);
      scene.add(consoleRoot);

      applyAdaptiveLayout();
    });

    // Set touch action none on host and canvas to prevent mobile scroll stealing
    host.style.touchAction = "none";
    renderer.domElement.style.touchAction = "none";

    const down = (e: PointerEvent) => {
      dragging = true;
      last = { x: e.clientX, y: e.clientY };
      try {
        host.setPointerCapture(e.pointerId);
      } catch {}
    };

    const move = (e: PointerEvent) => {
      if (!dragging) return;
      vx += (e.clientX - last.x) * 0.00042;
      vy += (e.clientY - last.y) * 0.0003;
      last = { x: e.clientX, y: e.clientY };
    };

    const up = () => (dragging = false);

    // Dedicated Touch Event Handlers for Mobile Phones
    let touchStartX = 0;
    let touchStartY = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        dragging = true;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        last = { x: touchStartX, y: touchStartY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!dragging || e.touches.length !== 1) return;
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0];
      const dx = touch.clientX - last.x;
      const dy = touch.clientY - last.y;
      vx += dx * 0.0016;
      vy += dy * 0.0012;
      last = { x: touch.clientX, y: touch.clientY };
    };

    const onTouchEnd = () => {
      dragging = false;
    };

    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);

    host.addEventListener("touchstart", onTouchStart, { passive: false });
    host.addEventListener("touchmove", onTouchMove, { passive: false });
    host.addEventListener("touchend", onTouchEnd, { passive: false });
    host.addEventListener("touchcancel", onTouchEnd, { passive: false });

    const clock = new THREE.Clock();

    const render = () => {
      raf = requestAnimationFrame(render);

      if (consoleRoot) {
        consoleRoot.rotation.y += vx;
        consoleRoot.rotation.x = THREE.MathUtils.clamp(consoleRoot.rotation.x + vy, -0.55, 0.55);
        vx *= 0.9;
        vy *= 0.9;

        if (!dragging) {
          consoleRoot.rotation.x += (0 - consoleRoot.rotation.x) * 0.045;
          consoleRoot.rotation.y += (0 - consoleRoot.rotation.y) * 0.045;
        }

        if (isDissolved) {
          dissolveProgress = Math.min(1.0, dissolveProgress + 0.025);
          screenMaterial.uniforms.uDissolve.value = dissolveProgress;

          const bloopScale = Math.max(0.001, (1.0 - dissolveProgress) * (1.0 + Math.sin(dissolveProgress * Math.PI) * 0.25));
          consoleRoot.scale.setScalar(bloopScale * (host.clientWidth / host.clientHeight < 0.88 ? 7.8 / modelMaxDim : 11.0 / modelMaxDim));
          consoleRoot.position.y += 0.02 * dissolveProgress;

          if (dissolveProgress >= 0.99) {
            consoleRoot.visible = false;
          }
        }
      }

      screenMaterial.uniforms.uTime.value = clock.getElapsedTime();
      warp *= 0.88;
      screenMaterial.uniforms.uWarp.value = warp;
      composer.render();
    };

    render();

    const resize = () => {
      if (!host) return;
      applyAdaptiveLayout();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      if (countdownTimerRef.current) clearTimeout(countdownTimerRef.current);
      if (countdownSecIntervalRef.current) clearInterval(countdownSecIntervalRef.current);
      video.pause();
      texture.dispose();
      screenMaterial.dispose();
      composer.dispose();
      renderer.dispose();
      host.replaceChildren();
    };
  }, [isDissolved, start5SecCountdown]);

  const pointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const r = event.currentTarget.getBoundingClientRect();
    pageRef.current?.style.setProperty("--show-x", `${((event.clientX - r.left) / r.width) * 100}%`);
    pageRef.current?.style.setProperty("--show-y", `${((event.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <main ref={pageRef} className="showreel-page" onPointerMove={pointerMove}>
      {/* Minimal Top Header */}
      <header className="se-site-header">
        <div className="se-header-brand">
          <Link href="/" className="se-brand-name">
            Aryan Kapil <span className="se-brand-sub">/ Film &amp; Motion</span>
          </Link>
        </div>

        <nav className="se-header-nav">
          {isDissolved && (
            <button
              onClick={() => {
                setIsDissolved(false);
                if (videoRef.current) {
                  videoRef.current.currentTime = 0;
                  videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
                }
              }}
              className="se-nav-link"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "inherit",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              ← Back to Showreel ↺
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleTheaterFullscreen();
            }}
            className="se-nav-link"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "4px",
              padding: "6px 12px",
              cursor: "pointer",
              font: "inherit",
              color: "#ffffff",
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              position: "relative",
              zIndex: 9999,
              pointerEvents: "auto",
            }}
          >
            {isTheaterFullscreen ? "✕ Minimize to 3D PSP" : "Enlarge Video ⛶"}
          </button>
          <Link
            href="/"
            className="se-nav-link"
            style={{
              position: "relative",
              zIndex: 9999,
              pointerEvents: "auto",
            }}
          >
            Back to Studio
          </Link>
          <a
            href="mailto:arkapil2007251@gmail.com?subject=Direct%20Inquiry"
            className="se-nav-link cta"
            style={{
              position: "relative",
              zIndex: 9999,
              pointerEvents: "auto",
            }}
          >
            Let&apos;s Talk
          </a>
        </nav>
      </header>

      {/* FULLSCREEN CINEMA THEATER OVERLAY (ENLARGED PSP VIDEO CONTENTS) */}
      {isTheaterFullscreen && (
        <div className="showreel-theater-overlay active">
          <div className="theater-video-wrapper">
            <video
              ref={theaterVideoRef}
              src="/videos/showreel.mp4"
              playsInline
              loop={false}
              muted={isMuted}
              className="theater-fullscreen-video"
              onClick={togglePlay}
              onTimeUpdate={(e) => {
                setCurrentTime(e.currentTarget.currentTime);
                if (e.currentTarget.duration && e.currentTarget.currentTime >= e.currentTarget.duration - 0.3) {
                  start5SecCountdown();
                }
              }}
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration || 1);
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                start5SecCountdown();
              }}
            />
          </div>

          {/* Top Floating Cinema Header */}
          <div className="theater-top-bar">
            <span className="theater-title">Aryan Kapil — Showreel / Theater Mode</span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleTheaterFullscreen();
              }}
              className="theater-exit-btn"
              aria-label="Minimize back to 3D PSP (F)"
            >
              ✕ Minimize to 3D PSP (F)
            </button>
          </div>
        </div>
      )}

      {/* 3D PSP Stage */}
      <div
        ref={mountRef}
        className={`psp-canvas ${isDissolved ? "dissolved" : ""}`}
        aria-label="Interactive 3D PSP Showreel Player. Drag to rotate."
      />

      {/* DUAL-LAYER LIQUID WATER FILL COUNTDOWN POPUP (TEXT INVERTS WHITE -> BLACK) */}
      {isCountdownActive && (
        <aside
          onClick={dissolveToWorks}
          className="liquid-countdown-popup"
          role="status"
          aria-label={`Advancing to work archive in ${countdownSeconds} seconds. Click to skip.`}
        >
          {/* Base Layer: Dark background with White Text */}
          <div className="liquid-base-layer">
            <span className="liquid-label">Work Archive in {countdownSeconds}s</span>
            <span className="liquid-arrow">Skip →</span>
          </div>

          {/* Liquid Fill Layer: Solid white water sweep 0% -> 100% */}
          <div className="liquid-fill-overlay" onAnimationEnd={dissolveToWorks}>
            <div className="liquid-fill-inner">
              <span className="liquid-label">Work Archive in {countdownSeconds}s</span>
              <span className="liquid-arrow">Skip →</span>
            </div>
          </div>
        </aside>
      )}

      {/* Floating Media Controls Overlay */}
      <div className={`media-controls-overlay ${isDissolved ? "hidden" : ""}`} style={{ zIndex: isTheaterFullscreen ? 8000 : 1000 }}>
        <div className="scrubber-container">
          <span className="time-label">{formatTime(currentTime)}</span>
          <div className="scrub-track">
            <div className="scrub-progress" style={{ width: `${(currentTime / duration) * 100}%` }} />
            <input
              type="range"
              min="0"
              max={duration || 1}
              step="0.1"
              value={currentTime}
              onChange={handleSeek}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                opacity: 0,
                cursor: "pointer",
              }}
              aria-label="Video timeline scrubber"
            />
          </div>
          <span className="time-label">{formatTime(duration)}</span>
        </div>

        <div className="control-buttons">
          <div className="control-group">
            {/* Play / Pause Toggle */}
            <div className="tooltip-container">
              <button onClick={togglePlay} className="icon-button" aria-label={isPlaying ? "Pause video" : "Play video"}>
                {isPlaying ? (
                  <svg viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
              <span className="tooltip-text">{isPlaying ? "Pause (Space)" : "Play (Space)"}</span>
            </div>

            {/* -10s Skip */}
            <div className="tooltip-container">
              <button onClick={() => skipSeconds(-10)} className="icon-button" aria-label="Rewind 10 seconds">
                <svg viewBox="0 0 24 24">
                  <path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z" />
                </svg>
              </button>
              <span className="tooltip-text">Rewind 10s (←)</span>
            </div>

            {/* +10s Skip */}
            <div className="tooltip-container">
              <button onClick={() => skipSeconds(10)} className="icon-button" aria-label="Forward 10 seconds">
                <svg viewBox="0 0 24 24">
                  <path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z" />
                </svg>
              </button>
              <span className="tooltip-text">Forward 10s (→)</span>
            </div>

            {/* Audio Mute/Unmute */}
            <div className="tooltip-container">
              <button onClick={toggleMute} className="icon-button" aria-label={isMuted ? "Unmute audio" : "Mute audio"}>
                {isMuted ? (
                  <svg viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  </svg>
                )}
              </button>
              <span className="tooltip-text">{isMuted ? "Unmute (M)" : "Mute (M)"}</span>
            </div>

            {/* Enlarge / Minimize Video Toggle */}
            <div className="tooltip-container">
              <button onClick={toggleTheaterFullscreen} className="icon-button" aria-label={isTheaterFullscreen ? "Minimize to 3D PSP" : "Enlarge Video"}>
                {isTheaterFullscreen ? (
                  <svg viewBox="0 0 24 24">
                    <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24">
                    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                  </svg>
                )}
              </button>
              <span className="tooltip-text">{isTheaterFullscreen ? "Minimize to PSP (F)" : "Enlarge Video (F)"}</span>
            </div>
          </div>

          {/* Trigger liquid countdown or direct skip */}
          <button onClick={start5SecCountdown} className="skip-to-works">
            Explore Works →
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* SECOND EIGHT INSPIRED MINIMALIST WORKS ARCHIVE           */}
      {/* ======================================================== */}
      <section className={`works-scroller-overlay ${isDissolved ? "active" : ""}`}>
        <div className="se-archive-inner">
          {/* Hero Headline */}
          <div className="se-archive-hero">
            <span className="se-hero-eyebrow">Aryan Kapil / Archive ®</span>
            <h1 className="se-hero-title">Crafting Emotion-Driven Narratives</h1>
            <p className="se-hero-sub">
              Director, Lead Editor &amp; Cinematographer crafting evocative cinema and visual systems.
            </p>

            {/* Minimalist Filter Bar with Integrated Navigation on the Right */}
            <div className="se-filter-bar">
              <div className="se-filter-tabs">
                <button
                  onClick={() => setActiveTab("editing")}
                  className={`se-filter-tab ${activeTab === "editing" ? "active" : ""}`}
                >
                  Video Editing ({EDITING_WORKS.length})
                </button>
                <button
                  onClick={() => setActiveTab("videography")}
                  className={`se-filter-tab ${activeTab === "videography" ? "active" : ""}`}
                >
                  Cinematography &amp; Color ({VIDEOGRAPHY_WORKS.length})
                </button>
                <button
                  onClick={() => setActiveTab("all")}
                  className={`se-filter-tab ${activeTab === "all" ? "active" : ""}`}
                >
                  All Work ({ALL_WORKS.length})
                </button>
              </div>

              {/* Seamless Typography Action Links Aligned with Tabs */}
              <div className="se-filter-actions">
                <button
                  onClick={() => {
                    setIsDissolved(false);
                    if (videoRef.current) {
                      videoRef.current.currentTime = 0;
                      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
                    }
                  }}
                  className="se-action-link"
                >
                  Replay Showreel ↺
                </button>
                <Link href="/graphic-design" className="se-action-link">
                  3D Design Globe →
                </Link>
              </div>
            </div>
          </div>

          {/* Section: Video Editing */}
          {(activeTab === "editing" || activeTab === "all") && (
            <div className="se-archive-section">
              <div className="se-section-header">
                <span className="se-section-num">01</span>
                <h2>Video Editing &amp; Rhythm</h2>
              </div>

              <div className="se-works-grid">
                {EDITING_WORKS.map((work) => (
                  <article
                    key={work.id}
                    className="se-card"
                    onClick={() => setSelectedWork(work)}
                    tabIndex={0}
                    role="button"
                    aria-label={`View ${work.title}`}
                  >
                    <div className="se-card-media">
                      <img src={work.posterSrc} alt={work.title} loading="lazy" />
                    </div>
                    <div className="se-card-meta">
                      <div className="se-meta-top">
                        <h3 className="se-meta-title">{work.title}</h3>
                        <span className="se-meta-year">{work.year}</span>
                      </div>
                      <p className="se-meta-role">
                        {work.role} {work.award ? `• ${work.award}` : ""}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Section: Videography & Cinematography */}
          {(activeTab === "videography" || activeTab === "all") && (
            <div className="se-archive-section">
              <div className="se-section-header">
                <span className="se-section-num">02</span>
                <h2>Cinematography, Lighting &amp; Color</h2>
              </div>

              {/* Minimalist RAW Log to Rec.709 Color Science Comparison Slider */}
              <LogGradedSlider
                logImage="/graphic-designs/full_size(tv banner).png"
                gradedImage="/graphic-designs/full_size(tv banner).png"
              />

              <div className="se-works-grid">
                {VIDEOGRAPHY_WORKS.map((work) => (
                  <article
                    key={work.id}
                    className="se-card"
                    onClick={() => setSelectedWork(work)}
                    tabIndex={0}
                    role="button"
                    aria-label={`View ${work.title}`}
                  >
                    <div className="se-card-media">
                      <img src={work.posterSrc} alt={work.title} loading="lazy" />
                    </div>
                    <div className="se-card-meta">
                      <div className="se-meta-top">
                        <h3 className="se-meta-title">{work.title}</h3>
                        <span className="se-meta-year">{work.year}</span>
                      </div>
                      <p className="se-meta-role">
                        {work.role} {work.award ? `• ${work.award}` : ""}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Minimal Footer */}
          <footer className="se-archive-footer">
            <div className="se-footer-left">
              <span>Aryan Kapil — Mumbai, India</span>
            </div>
            <div className="se-footer-right">
              <Link href="/" className="se-footer-link">
                Back to Studio
              </Link>
              <Link href="/graphic-design" className="se-footer-link">
                3D Design Globe
              </Link>
              <a href="mailto:arkapil2007251@gmail.com?subject=Direct%20Inquiry" className="se-footer-link">
                Direct Email
              </a>
            </div>
          </footer>
        </div>
      </section>

      {/* Streamlined Minimalist Detail Lightbox */}
      {selectedWork && (
        <div className="cinematic-modal active" onClick={() => setSelectedWork(null)}>
          <button className="cinematic-modal-close" onClick={() => setSelectedWork(null)} aria-label="Close modal">
            ×
          </button>
          <div className="cinematic-content se-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="cinematic-media">
              {selectedWork.mediaType === "video" ? (
                <video src={selectedWork.mediaSrc} autoPlay loop playsInline controls style={{ width: "100%", height: "100%" }} />
              ) : (
                <img src={selectedWork.mediaSrc} alt={selectedWork.title} />
              )}
            </div>

            <div className="cinematic-details se-modal-details">
              {selectedWork.award && <div className="cinematic-award">{selectedWork.award}</div>}
              <h3>{selectedWork.title}</h3>

              <div className="cinematic-meta">
                <div className="meta-item">
                  <span className="meta-label">ROLE</span>
                  <span className="meta-value">{selectedWork.role}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">YEAR</span>
                  <span className="meta-value">{selectedWork.year}</span>
                </div>
              </div>

              <p className="cinematic-desc">{selectedWork.description}</p>

              <div className="cinematic-action">
                <a
                  href={`mailto:arkapil2007251@gmail.com?subject=Inquiry%20%E2%80%94%20${encodeURIComponent(
                    selectedWork.title
                  )}`}
                  className="play-full-btn"
                  style={{ textDecoration: "none" }}
                >
                  Inquire About Project ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
