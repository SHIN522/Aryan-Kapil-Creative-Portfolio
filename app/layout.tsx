import type { Metadata } from "next";
import "./globals.css";
import "./showreel-effects.css";
import "./editorial.css";
import "./cursor.css";
import "./showreel-hover.css";
import "./psp-ephemera.css";
import "./portrait-and-invert.css";
import "./about-controls.css";
import "./second-eight.css";
import "./globe.css";
import "./audio-toggle.css";
import "./pixel-tower.css";
import Soundscape from "../components/Soundscape";

import PrecisionRuler from "../components/PrecisionRuler";
import StudioCrosshair from "../components/StudioCrosshair";



export const metadata: Metadata = {
  title: "Aryan Kapil Creative Portfolio | Pixel Knight Tower",
  description: "Official Creative Portfolio of Aryan Kapil featuring the Subterranean Pixel Knight Tower, 3D Graphic Design Globe, and Showreel.",
};


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PrecisionRuler />
        <StudioCrosshair />
        <Soundscape />
        {children}
      </body>
    </html>
  );
}


