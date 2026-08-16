"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import * as THREE from "three";
import ProjectModal, { GraphicProject } from "./ProjectModal";

// ============================================
// ALL 14 GRAPHIC DESIGN ARTWORKS & POSTERS
// ============================================
const GRAPHIC_DESIGN_ARTWORKS: GraphicProject[] = [
  {
    id: "team_symphony",
    imageSrc: "/graphic-designs/team-symphony.png",
    aspectRatio: 1080 / 1920, // 0.56
    title: "Team Symphony Poster",
    neonColor: "#e74c3c",
  },
  {
    id: "team_tubelight",
    imageSrc: "/graphic-designs/team-tubelight.jpg",
    aspectRatio: 1080 / 1920, // 0.56
    title: "Team Tubelight Poster",
    neonColor: "#f1c40f",
  },
  {
    id: "social_anxiety",
    imageSrc: "/graphic-designs/social-anxiety.jpg",
    aspectRatio: 1080 / 1350, // 0.80
    title: "Social Anxiety Poster",
    neonColor: "#2ed573",
  },
  {
    id: "aryan_xxxl",
    imageSrc: "/graphic-designs/Aryan_XXXL.png",
    aspectRatio: 3508 / 4961, // 0.71
    title: "Aryan XXXL",
    neonColor: "#ff4757",
  },
  {
    id: "member_hoodie",
    imageSrc: "/graphic-designs/MEMBER_HOODIE_ARYAN.png",
    aspectRatio: 3508 / 4961, // 0.71
    title: "Member Hoodie",
    neonColor: "#00f2fe",
  },
  {
    id: "farz_artwork",
    imageSrc: "/graphic-designs/farz(jpg).png",
    aspectRatio: 4000 / 4000, // 1.00
    title: "Farz Artwork",
    neonColor: "#f6d265",
  },
  {
    id: "tv_banner",
    imageSrc: "/graphic-designs/full_size(tv banner).png",
    aspectRatio: 2560 / 1440, // 1.78
    title: "Wide TV Banner",
    neonColor: "#2ed573",
  },
  {
    id: "aryan_3xl",
    imageSrc: "/graphic-designs/Aryan_3XL.png",
    aspectRatio: 2480 / 3508, // 0.71
    title: "Aryan 3XL",
    neonColor: "#ffa502",
  },
  {
    id: "combined_posters",
    imageSrc: "/graphic-designs/Copy of Combined Posters .png",
    aspectRatio: 1414 / 2000, // 0.71
    title: "Combined Posters",
    neonColor: "#ff6b81",
  },
  {
    id: "diwali_poster_4",
    imageSrc: "/graphic-designs/Diwali Greeting Poster in Yellow Red Retro Kitsch Style (Instagram Post (34)) (4).png",
    aspectRatio: 1080 / 1440, // 0.75
    title: "Diwali Retro Poster IV",
    neonColor: "#ff9ff3",
  },
  {
    id: "diwali_poster_5",
    imageSrc: "/graphic-designs/Diwali Greeting Poster in Yellow Red Retro Kitsch Style (Instagram Post (34)) (5).png",
    aspectRatio: 1080 / 1440, // 0.75
    title: "Diwali Retro Poster V",
    neonColor: "#eccc68",
  },
  {
    id: "m_poster",
    imageSrc: "/graphic-designs/Copy of M.png",
    aspectRatio: 1587 / 2245, // 0.71
    title: "M Poster",
    neonColor: "#a855f7",
  },
  {
    id: "mosaic_members",
    imageSrc: "/graphic-designs/Mosaic Members Post (Instagram Post (45)).png",
    aspectRatio: 1080 / 1350, // 0.80
    title: "Mosaic Members",
    neonColor: "#70a1ff",
  },
  {
    id: "ganesh_chaturthi",
    imageSrc: "/graphic-designs/White and Blue Elegant Minimal Ganesh Chaturthi Greetings Instagram Post (Instagram Post).png",
    aspectRatio: 1080 / 1080, // 1.00
    title: "Minimal Greetings",
    neonColor: "#1e90ff",
  },
];

function playHoverSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1440, ctx.currentTime + 0.035);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.045);
  } catch {}
}

export default function GraphicDesignGlobe() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<GraphicProject | null>(null);
  const [isRotatingManually, setIsRotatingManually] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const selectProjectCallback = useCallback((project: GraphicProject) => {
    setSelectedProject(project);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let rafId = 0;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040407, 0.016);

    const camera = new THREE.PerspectiveCamera(
      window.innerWidth < 768 ? 44 : 34,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, window.innerWidth < 768 ? 12.0 : 10.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const pointLight = new THREE.PointLight(0x00f2fe, 3, 50);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // ============================================
    // 1. CENTRAL SPHERICAL CORE & CYBER CIRCUIT
    // ============================================
    const coreGroup = new THREE.Group();
    globeGroup.add(coreGroup);

    // Inner Glowing Core Sphere
    const innerCoreGeo = new THREE.SphereGeometry(0.55, 32, 32);
    const innerCoreMat = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.85,
    });
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    coreGroup.add(innerCoreMesh);

    // Core Aura Sphere
    const auraCoreGeo = new THREE.SphereGeometry(0.68, 32, 32);
    const auraCoreMat = new THREE.MeshBasicMaterial({
      color: 0x70a1ff,
      transparent: true,
      opacity: 0.25,
      side: THREE.BackSide,
    });
    const auraCoreMesh = new THREE.Mesh(auraCoreGeo, auraCoreMat);
    coreGroup.add(auraCoreMesh);

    // Outer Geometric Wireframe Cage
    const wireCoreGeo = new THREE.IcosahedronGeometry(0.82, 1);
    const wireCoreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const wireCoreMesh = new THREE.Mesh(wireCoreGeo, wireCoreMat);
    coreGroup.add(wireCoreMesh);

    // ============================================
    // 2. ARTWORK CARDS & CONNECTING CIRCUITS
    // ============================================
    const textureLoader = new THREE.TextureLoader();
    const displayList = GRAPHIC_DESIGN_ARTWORKS;
    const totalProjects = displayList.length;

    const sphereRadius = window.innerWidth < 768 ? 1.85 : 2.25;
    const cardDataList: {
      mesh: THREE.Mesh;
      borderMesh: THREE.Mesh;
      circuitLine: THREE.Line;
      circuitPositions: Float32Array;
      pulseNode: THREE.Mesh;
      project: GraphicProject;
      basePos: THREE.Vector3;
      normal: THREE.Vector3;
      targetScale: number;
      currentScale: number;
      targetOffset: number;
      currentOffset: number;
    }[] = [];

    const phiGolden = Math.PI * (3 - Math.sqrt(5));

    displayList.forEach((project, i) => {
      const y = 1 - (i / (totalProjects - 1 || 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phiGolden * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const normal = new THREE.Vector3(x, y, z).normalize();
      const basePos = normal.clone().multiplyScalar(sphereRadius);

      const isPortrait = project.aspectRatio < 1;
      let cardW = isPortrait ? 0.60 : 0.95;
      let cardH = isPortrait ? 0.60 / project.aspectRatio : 0.95 / project.aspectRatio;

      if (cardH > 0.95) {
        cardH = 0.95;
        cardW = cardH * project.aspectRatio;
      }
      if (cardW > 1.05) {
        cardW = 1.05;
        cardH = cardW / project.aspectRatio;
      }

      const cardGeo = new THREE.PlaneGeometry(cardW, cardH);
      const borderGeo = new THREE.PlaneGeometry(cardW + 0.025, cardH + 0.025);

      const texture = textureLoader.load(project.imageSrc);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;

      const material = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.FrontSide,
        transparent: false,
      });

      const mesh = new THREE.Mesh(cardGeo, material);
      mesh.position.copy(basePos);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      mesh.userData = { project, index: i };

      const borderMaterial = new THREE.MeshBasicMaterial({
        color: new THREE.Color(project.neonColor || "#ffffff"),
        transparent: true,
        opacity: 0.3,
        side: THREE.BackSide,
      });
      const borderMesh = new THREE.Mesh(borderGeo, borderMaterial);
      borderMesh.position.set(0, 0, -0.003);
      mesh.add(borderMesh);

      globeGroup.add(mesh);

      // Circuit line
      const circuitPositions = new Float32Array(6);
      const coreConnectionPoint = normal.clone().multiplyScalar(0.55);
      
      circuitPositions[0] = coreConnectionPoint.x;
      circuitPositions[1] = coreConnectionPoint.y;
      circuitPositions[2] = coreConnectionPoint.z;
      circuitPositions[3] = basePos.x;
      circuitPositions[4] = basePos.y;
      circuitPositions[5] = basePos.z;

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute("position", new THREE.BufferAttribute(circuitPositions, 3));

      const lineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(project.neonColor || "#00f2fe"),
        transparent: true,
        opacity: 0.28,
        linewidth: 1,
      });
      const circuitLine = new THREE.Line(lineGeo, lineMat);
      globeGroup.add(circuitLine);

      // Energy node particle
      const pulseGeo = new THREE.SphereGeometry(0.028, 8, 8);
      const pulseMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(project.neonColor || "#ffffff"),
        transparent: true,
        opacity: 0.85,
      });
      const pulseNode = new THREE.Mesh(pulseGeo, pulseMat);
      pulseNode.position.copy(coreConnectionPoint);
      globeGroup.add(pulseNode);

      cardDataList.push({
        mesh,
        borderMesh,
        circuitLine,
        circuitPositions,
        pulseNode,
        project,
        basePos,
        normal,
        targetScale: 1,
        currentScale: 1,
        targetOffset: 0,
        currentOffset: 0,
      });
    });

    let isDragging = false;
    let lastPointer = { x: 0, y: 0 };
    let velX = 0;
    let velY = 0;
    let hoveredCardIdx: number | null = null;
    let lastHoveredIdx: number | null = null;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    // Prevent default touch scrolling and ensure immediate touch tracking
    container.style.touchAction = "none";
    renderer.domElement.style.touchAction = "none";

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointer = { x: e.clientX, y: e.clientY };
      try {
        container.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastPointer.x;
        const dy = e.clientY - lastPointer.y;
        velX += dx * 0.00075;
        velY += dy * 0.00075;
        lastPointer = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {}
    };

    // Dedicated Touch Listeners for Mobile Phones (100% reliable)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchMoved = false;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        touchMoved = false;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        lastPointer = { x: touchStartX, y: touchStartY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0];
      const dx = touch.clientX - lastPointer.x;
      const dy = touch.clientY - lastPointer.y;
      if (Math.abs(touch.clientX - touchStartX) > 5 || Math.abs(touch.clientY - touchStartY) > 5) {
        touchMoved = true;
      }
      velX += dx * 0.0022;
      velY += dy * 0.0022;
      lastPointer = { x: touch.clientX, y: touch.clientY };
    };

    const onTouchEnd = (e: TouchEvent) => {
      isDragging = false;
      if (!touchMoved && e.changedTouches.length === 1) {
        const touch = e.changedTouches[0];
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const intersects = raycaster.intersectObjects(cardDataList.map((item) => item.mesh), false);
        if (intersects.length > 0) {
          const hitMesh = intersects[0].object as THREE.Mesh;
          const index = cardDataList.findIndex((item) => item.mesh === hitMesh);
          if (index !== -1) {
            selectProjectCallback(cardDataList[index].project);
          }
        }
      }
    };

    const onClick = () => {
      if (hoveredCardIdx !== null) {
        const item = cardDataList[hoveredCardIdx];
        if (item) {
          selectProjectCallback(item.project);
        }
      }
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("click", onClick);

    container.addEventListener("touchstart", onTouchStart, { passive: false });
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    container.addEventListener("touchend", onTouchEnd, { passive: false });
    container.addEventListener("touchcancel", onTouchEnd, { passive: false });

    let initialSpinVelocity = 0.042;
    const baseSteadySpeed = 0.0022;
    let tick = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      tick++;

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(cardDataList.map((item) => item.mesh), false);

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object as THREE.Mesh;
        const index = cardDataList.findIndex((item) => item.mesh === hitMesh);
        if (index !== -1) {
          hoveredCardIdx = index;
          if (lastHoveredIdx !== index) {
            playHoverSound();
            lastHoveredIdx = index;
            setHoveredIndex(index);
          }
        }
      } else {
        hoveredCardIdx = null;
        if (lastHoveredIdx !== null) {
          lastHoveredIdx = null;
          setHoveredIndex(null);
        }
      }

      initialSpinVelocity *= 0.991;

      const isAnyHovered = hoveredCardIdx !== null;
      const targetSpeed = isAnyHovered || !isRotatingManually ? 0 : baseSteadySpeed + initialSpinVelocity;

      globeGroup.rotation.y += targetSpeed + velX;
      globeGroup.rotation.x += targetSpeed * 0.28 + velY;

      velX *= 0.92;
      velY *= 0.92;

      const corePulse = 1 + Math.sin(tick * 0.06) * 0.05;
      innerCoreMesh.scale.setScalar(corePulse);
      auraCoreMesh.scale.setScalar(corePulse * 1.05);
      wireCoreMesh.rotation.y -= 0.012;
      wireCoreMesh.rotation.x += 0.006;

      cardDataList.forEach((item, idx) => {
        const isThisHovered = hoveredCardIdx === idx;

        item.targetScale = isThisHovered ? 2.1 : 1.0;
        item.targetOffset = isThisHovered ? 1.1 : 0.0;
        item.mesh.renderOrder = isThisHovered ? 999 : 0;

        item.currentScale += (item.targetScale - item.currentScale) * 0.15;
        item.currentOffset += (item.targetOffset - item.currentOffset) * 0.15;

        item.mesh.scale.setScalar(item.currentScale);

        const currentCardPos = item.basePos.clone().add(item.normal.clone().multiplyScalar(item.currentOffset));
        item.mesh.position.copy(currentCardPos);

        const borderMat = item.borderMesh.material as THREE.MeshBasicMaterial;
        const targetBorderOpacity = isThisHovered ? 1.0 : 0.3;
        borderMat.opacity += (targetBorderOpacity - borderMat.opacity) * 0.15;

        const linePos = item.circuitPositions;
        linePos[3] = currentCardPos.x;
        linePos[4] = currentCardPos.y;
        linePos[5] = currentCardPos.z;
        item.circuitLine.geometry.attributes.position.needsUpdate = true;

        const lineMat = item.circuitLine.material as THREE.LineBasicMaterial;
        const targetLineOpacity = isThisHovered ? 0.95 : 0.25;
        lineMat.opacity += (targetLineOpacity - lineMat.opacity) * 0.15;

        const pulseT = ((tick * 0.018 + idx * 0.1) % 1);
        const corePoint = item.normal.clone().multiplyScalar(0.55 * corePulse);
        const pulsePos = new THREE.Vector3().lerpVectors(corePoint, currentCardPos, pulseT);
        item.pulseNode.position.copy(pulsePos);
        
        const pulseMat = item.pulseNode.material as THREE.MeshBasicMaterial;
        pulseMat.opacity = (1 - pulseT * 0.4) * (isThisHovered ? 1.0 : 0.7);
      });

      renderer.render(scene, camera);
    };

    render();

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.fov = window.innerWidth < 768 ? 44 : 34;
      camera.position.z = window.innerWidth < 768 ? 12.0 : 10.5;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("click", onClick);
      renderer.dispose();
      container.replaceChildren();
    };
  }, [isRotatingManually, selectProjectCallback]);

  return (
    <div className="graphic-globe-wrapper">
      <div ref={mountRef} className="globe-canvas-host" />

      <header className="globe-hud-header">
        <div className="globe-nav-left">
          <Link href="/" className="back-link">
            ← BACK TO SHOP
          </Link>
          <div className="globe-title-group">
            <p className="mono-badge">ARYAN KAPIL / GRAPHIC DESIGN</p>
            <h1>3D Design Globe</h1>
          </div>
        </div>
      </header>

      <div className={`hover-hud-banner ${hoveredIndex !== null ? "active" : ""}`}>
        <span className="live-dot" />
        <strong className="hud-project-title">
          {hoveredIndex !== null ? "CLICK ARTWORK TO EXPAND FULLSCREEN" : "DRAG TO SPIN 360°"}
        </strong>
        <span className="hud-instruction">— CONNECTED VIA CENTRAL CORE CIRCUITS</span>
      </div>

      <div className="globe-spatial-guide">
        <span>DRAG TO ROTATE 360°</span>
        <div className="guide-controls">
          <button
            onClick={() => setIsRotatingManually((prev) => !prev)}
            className="control-pill"
            aria-label="Toggle globe auto rotation"
          >
            {isRotatingManually ? "AUTO-SPIN: ON" : "AUTO-SPIN: PAUSED"}
          </button>
        </div>
        <span>HOVER TO PAUSE &amp; ENLARGE</span>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
