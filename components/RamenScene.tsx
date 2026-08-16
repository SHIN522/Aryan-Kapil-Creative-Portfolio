"use client";
import { useEffect, useRef } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import * as THREE from "three";

const baked = ["ramenShop", "machines", "floor", "misc", "graphics"] as const;
const meshMap: Record<string, typeof baked[number]> = {
  ramenShopJoined: "ramenShop",
  machinesJoined: "machines",
  floor: "floor",
  miscJoined: "misc",
  graphicsJoined: "graphics",
};
const neonNames = new Set([
  "neonPink",
  "neonYellow",
  "neonBlue",
  "neonGreen",
  "lampLights",
  "storageLight",
  "portalLight",
  "blueLights",
  "redLED",
  "yellowRightLight",
  "creditsOrange",
  "greenLED",
  "greenSignSquare",
  "jZhouPink",
  "poleLight",
  "projectsRed",
  "aboutMeBlue",
  "articlesRed",
  "vendingMachineLight",
  "arcadeRim",
]);

export default function RamenScene({ onAbout }: { onAbout: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current!;
    let raf = 0;
    let disposed = false;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.touchAction = "none";
    host.style.touchAction = "none";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#110c16");
    scene.fog = new THREE.Fog("#110c16", 18, 42);

    const isSmall = host.clientWidth < 768;
    const camera = new THREE.PerspectiveCamera(isSmall ? 80 : 75, host.clientWidth / host.clientHeight, 0.4, 50);
    if (isSmall) {
      camera.position.set(13.5, 5.8, -9.6);
    } else {
      camera.position.set(15.9, 6.8, -11.4);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0, -1);
    controls.enableDamping = true;
    controls.rotateSpeed = 1.2;
    controls.zoomSpeed = 0.8;
    controls.enablePan = false;
    controls.minPolarAngle = 0.2 * Math.PI;
    controls.maxPolarAngle = 0.55 * Math.PI;
    controls.minDistance = 7;
    controls.maxDistance = 18;

    const draco = new DRACOLoader().setDecoderPath("/draco/");
    const loader = new GLTFLoader().setDRACOLoader(draco);
    const textureLoader = new THREE.TextureLoader();
    const materials: Partial<Record<(typeof baked)[number], THREE.MeshBasicMaterial>> = {};

    let shop: THREE.Object3D | undefined;
    const applyBakedMaterials = (shopObj: THREE.Object3D) =>
      shopObj.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        const key = meshMap[object.name];
        if (key && materials[key]) object.material = materials[key]!;
        if (neonNames.has(object.name)) {
          object.material = new THREE.MeshBasicMaterial({
            color: (object.material as THREE.MeshBasicMaterial).color ?? new THREE.Color("#fff"),
          });
        }
      });

    Promise.all(
      baked.map(
        (key) =>
          new Promise<void>((resolve) =>
            textureLoader.load(
              `/textures/baked/${key === "graphics" ? "graphicsBaked512" : `${key}Baked1024`}.png`,
              (tex) => {
                tex.flipY = false;
                tex.colorSpace = THREE.SRGBColorSpace;
                materials[key] = new THREE.MeshBasicMaterial({ map: tex });
                resolve();
              },
              undefined,
              () => resolve()
            )
          )
      )
    ).then(() => {
      if (shop) applyBakedMaterials(shop);
    });

    loader.load(
      "/models/ramenShop/glTF/ramenShop.gltf",
      (gltf) => {
        if (disposed) return;
        shop = gltf.scene;
        applyBakedMaterials(shop);
        scene.add(shop);

        const fan1 = shop.getObjectByName("fan1");
        const fan2 = shop.getObjectByName("fan2");
        const dish = shop.getObjectByName("dish");

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();

        const onClick = (event: PointerEvent) => {
          const r = renderer.domElement.getBoundingClientRect();
          pointer.set(((event.clientX - r.left) / r.width) * 2 - 1, -((event.clientY - r.top) / r.height) * 2 + 1);
          raycaster.setFromCamera(pointer, camera);
          const hit = raycaster.intersectObjects(shop!.children, true)[0]?.object.name;
          if (hit?.toLowerCase().includes("about")) onAbout();
        };

        renderer.domElement.addEventListener("click", onClick);

        const clock = new THREE.Clock();
        const draw = () => {
          raf = requestAnimationFrame(draw);
          const t = clock.getElapsedTime();
          if (fan1) fan1.rotation.y = -t * 3;
          if (fan2) fan2.rotation.y = -t * 3;
          if (dish) dish.rotation.y = Math.sin(t * 0.5) * 0.4 - 0.2 * Math.PI;
          controls.update();
          renderer.render(scene, camera);
        };
        draw();
      },
      undefined,
      () => {
        const draw = () => {
          raf = requestAnimationFrame(draw);
          controls.update();
          renderer.render(scene, camera);
        };
        draw();
      }
    );

    const resize = () => {
      const small = host.clientWidth < 768;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.fov = small ? 80 : 75;
      if (small) {
        camera.position.set(13.5, 5.8, -9.6);
      } else {
        camera.position.set(15.9, 6.8, -11.4);
      }
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      controls.dispose();
      draco.dispose();
      renderer.dispose();
      host.replaceChildren();
    };
  }, [onAbout]);

  return <div ref={root} className="ramen-canvas" aria-label="Interactive 3D ramen shop. Drag to explore." />;
}
