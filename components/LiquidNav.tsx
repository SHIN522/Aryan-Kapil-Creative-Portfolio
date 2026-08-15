"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LiquidNav({ onAbout }: { onAbout?: () => void }) {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(true);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
  const glareRef = useRef<HTMLDivElement>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);

  const items = [
    { label: "01 SHOWREEL", href: "/showreel", type: "link" },
    { label: "02 GRAPHIC DESIGN", href: "/graphic-design", type: "link" },
    { label: "03 ABOUT ME", href: "#about", type: "action" },
  ];

  const getActiveIndex = () => {
    if (pathname === "/showreel") return 0;
    if (pathname === "/graphic-design") return 1;
    return -1;
  };

  const [activeIndex, setActiveIndex] = useState(getActiveIndex());

  useEffect(() => {
    setActiveIndex(getActiveIndex());
  }, [pathname]);

  useEffect(() => {
    if (activeIndex >= 0 && btnRefs.current[activeIndex]) {
      const el = btnRefs.current[activeIndex];
      if (el) {
        setPillStyle({ left: el.offsetLeft, width: el.offsetWidth });
      }
    }
  }, [activeIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (glareRef.current) {
      glareRef.current.style.setProperty("--x", `${x}px`);
      glareRef.current.style.setProperty("--y", `${y}px`);
    }
  };

  return (
    <nav id="se2-liquid-nav" className={isDark ? "is-dark" : "is-light"} aria-label="Main Navigation">
      <div className="liquid-nav" onMouseMove={handleMouseMove} ref={navContainerRef}>
        <div className="liquid-glare-container" aria-hidden="true">
          <div className="liquid-glare" ref={glareRef} />
        </div>

        <div className="nav-items">
          {activeIndex >= 0 && (
            <div
              className="active-pill"
              style={{
                transform: `translateX(${pillStyle.left}px)`,
                width: `${pillStyle.width}px`,
              }}
            />
          )}

          <Link
            href="/"
            className={`liquid-nav-btn brand-btn ${pathname === "/" ? "active" : ""}`}
            aria-label="Home"
          >
            <span className="brand-dot" />
            <span className="btn-content">ARYAN</span>
          </Link>

          <div className="divider" aria-hidden="true" />

          {items.map((item, i) => {
            if (item.type === "action") {
              return (
                <button
                  key={item.label}
                  ref={(el) => { btnRefs.current[i] = el; }}
                  onClick={() => {
                    setActiveIndex(i);
                    onAbout?.();
                    window.dispatchEvent(new CustomEvent("open-about-overlay"));
                  }}
                  className={`liquid-nav-btn ${activeIndex === i ? "active" : ""}`}
                >
                  <span className="btn-content">{item.label}</span>
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                ref={(el) => { btnRefs.current[i] = el; }}
                href={item.href}
                onClick={() => setActiveIndex(i)}
                className={`liquid-nav-btn ${activeIndex === i ? "active" : ""}`}
              >
                <span className="btn-content">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="divider" aria-hidden="true" />

        <button
          className="theme-btn"
          onClick={() => {
            setIsDark(!isDark);
            document.body.classList.toggle("light-mode");
          }}
          aria-label="Toggle theme"
          title="Toggle Theme"
        >
          <div className="theme-icon-wrapper">
            <svg className="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
            <svg className="moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </div>
        </button>
      </div>
    </nav>
  );
}
