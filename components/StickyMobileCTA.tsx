"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function StickyMobileCTA() {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Hide sticky CTA on homepage, showreel, and graphic-design to prevent dock collision
  if (!isMobile || pathname === "/" || pathname === "/showreel" || pathname === "/graphic-design") {
    return null;
  }

  return (
    <div className="mobile-sticky-cta visible" role="toolbar" aria-label="Quick action navigation">
      <a
        href="mailto:arkapil2007251@gmail.com?subject=Direct%20Inquiry"
        className="mobile-cta-btn primary"
        aria-label="Send direct email inquiry"
      >
        <span>✉️</span> HIRE / CONTACT
      </a>

      <a
        href="https://instagram.com/aryaaankapil"
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-cta-btn"
        aria-label="Instagram profile"
      >
        <span>📸</span> INSTA
      </a>

      <Link href="/graphic-design" className="mobile-cta-btn" aria-label="3D Graphic Design Globe">
        <span>🌐</span> 3D GLOBE
      </Link>
    </div>
  );
}
