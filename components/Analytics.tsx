"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Lightweight, zero-cookie privacy-preserving page view dispatcher
    if (typeof window !== "undefined") {
      const pageData = {
        path: pathname,
        timestamp: new Date().toISOString(),
        viewport: `${window.innerWidth}x${window.innerHeight}`,
      };
      // Internal telemetry event log (no invasive third-party ad networks)
      if (process.env.NODE_ENV === "development") {
        console.log("[Telemetry] Page view:", pageData.path);
      }
    }
  }, [pathname]);

  return null;
}
