"use client";

import { useEffect, useRef } from "react";

export default function PrecisionRuler() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let offset = 0;
    let targetOffset = 0;
    let rafId = 0;
    const DPR = window.devicePixelRatio || 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.offsetWidth;
      const h = parent.offsetHeight;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    const draw = (off: number) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.offsetWidth;
      const h = parent.offsetHeight;
      ctx.clearRect(0, 0, w * DPR, h * DPR);

      const spacing = 8;
      const totalTicks = Math.ceil(w / spacing) + 60;
      const startTick = Math.floor(-off / spacing) - 30;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.font = `${9 * DPR}px 'DM Mono', monospace`;
      ctx.textAlign = "center";

      for (let i = startTick; i < startTick + totalTicks; i++) {
        const x = Math.round((i * spacing + off) * DPR) + 0.5;
        if (x < -spacing * DPR || x > (w + spacing) * DPR) continue;

        const isMajor = i % 10 === 0;
        const isMid = i % 5 === 0;
        const tickH = isMajor ? h * DPR * 0.6 : isMid ? h * DPR * 0.38 : h * DPR * 0.22;

        ctx.lineWidth = 0.5 * DPR;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, tickH);
        ctx.stroke();

        if (isMajor) {
          const label = (Math.abs(i) * 0.008).toFixed(3);
          ctx.globalAlpha = 0.6;
          ctx.fillText(label, x, h * DPR - 3 * DPR);
          ctx.globalAlpha = 1;
        }
      }
    };

    const animate = () => {
      offset += (targetOffset - offset) * 0.07;
      draw(offset);
      rafId = requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      const center = window.innerWidth / 2;
      targetOffset = (e.clientX - center) * 0.35;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    resize();
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <aside id="site-ruler" aria-hidden="true">
      <canvas ref={canvasRef} />
    </aside>
  );
}
