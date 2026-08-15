"use client";

import { useEffect, useRef } from "react";

export default function StudioCrosshair() {
  const xLineRef = useRef<HTMLDivElement>(null);
  const yLineRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;

    let targetVal = 0;
    let currentVal = 0;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      if (xLineRef.current) xLineRef.current.style.top = `${e.clientY}px`;
      if (yLineRef.current) yLineRef.current.style.left = `${e.clientX}px`;

      if (numberRef.current) {
        numberRef.current.style.left = `${e.clientX + 16}px`;
        numberRef.current.style.top = `${e.clientY + 16}px`;
      }

      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetVal = Math.sqrt(nx * nx + ny * ny) * 1.818;
    };

    const animate = () => {
      currentVal += (targetVal - currentVal) * 0.08;
      if (numberRef.current) {
        numberRef.current.textContent = currentVal.toFixed(3);
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <>
      <div ref={xLineRef} id="cursor-crosshair-x" aria-hidden="true" />
      <div ref={yLineRef} id="cursor-crosshair-y" aria-hidden="true" />
      <div ref={numberRef} id="cursor-number" aria-hidden="true">
        0.000
      </div>
    </>
  );
}
