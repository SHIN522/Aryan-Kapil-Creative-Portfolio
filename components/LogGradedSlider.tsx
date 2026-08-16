"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface LogGradedSliderProps {
  logImage?: string;
  gradedImage?: string;
}

export default function LogGradedSlider({
  logImage = "/graphic-designs/full_size(tv banner).png",
  gradedImage = "/graphic-designs/full_size(tv banner).png",
}: LogGradedSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div className="se-slider-wrapper">
      <div
        ref={containerRef}
        className="se-slider-container"
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX);
        }}
      >
        {/* Graded Frame (Base Layer) */}
        <div
          className="se-slider-graded"
          style={{
            backgroundImage: `url('${gradedImage}')`,
          }}
        />

        {/* RAW Log Frame (Clipped Layer) */}
        <div
          className="se-slider-log"
          style={{
            clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
            backgroundImage: `url('${logImage}')`,
          }}
        />

        {/* Divider Line & Minimal Handle */}
        <div
          className="se-slider-line"
          style={{
            left: `${sliderPos}%`,
          }}
        >
          <div className="se-slider-handle">
            <span>⟷</span>
          </div>
        </div>

        {/* Minimal Understated Labels */}
        <span className="se-badge se-badge-left">RAW LOG SENSOR</span>
        <span className="se-badge se-badge-right">REC.709 GRADE</span>
      </div>

      <div className="se-slider-caption">
        <span className="se-caption-title">Color Grading &amp; Sensor Profile Comparison</span>
        <span className="se-caption-sub">DaVinci Resolve / Custom Film Emulation LUTs</span>
      </div>
    </div>
  );
}
