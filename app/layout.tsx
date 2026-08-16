import type { Metadata, Viewport } from "next";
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
import "./showreel-scroller.css";
import "./mobile-optimizations.css";
import Soundscape from "../components/Soundscape";
import PrecisionRuler from "../components/PrecisionRuler";
import StudioCrosshair from "../components/StudioCrosshair";
import CookieBanner from "../components/CookieBanner";
import Analytics from "../components/Analytics";
import StickyMobileCTA from "../components/StickyMobileCTA";

export const viewport: Viewport = {
  themeColor: "#05070a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aryan-kapil-creative-portfolio.vercel.app"),
  title: {
    default: "Aryan Kapil Creative Portfolio | Filmmaker, Director & Visual Storyteller",
    template: "%s | Aryan Kapil",
  },
  description:
    "Official Creative Portfolio of Aryan Kapil. Award-winning director, lead editor, and visual designer. Featuring 3D Three.js constellations, the Sony PSP Showreel player, and Kalakriti 4.0 Best Film Winner archives.",
  keywords: [
    "Aryan Kapil",
    "Filmmaker",
    "Director",
    "Editor",
    "Cinematographer",
    "Graphic Designer",
    "Kalakriti 4.0 Winner",
    "Three.js 3D Portfolio",
    "Visual Storyteller",
    "Mumbai India",
  ],
  authors: [{ name: "Aryan Kapil", url: "https://instagram.com/aryaaankapil" }],
  creator: "Aryan Kapil",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aryan-kapil-creative-portfolio.vercel.app",
    title: "Aryan Kapil Creative Portfolio | Filmmaker & Visual Storyteller",
    description:
      "Award-winning director & lead editor. Explore the 3D PSP Showreel, 3D Graphic Design Globe, and cinematic works.",
    siteName: "Aryan Kapil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Kapil Creative Portfolio",
    description: "Filmmaker, Director & Visual Storyteller. 3D Systems & Directorial Showreels.",
    creator: "@aryaaankapil",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PrecisionRuler />
        <StudioCrosshair />
        <Soundscape />
        <Analytics />
        {children}
        <CookieBanner />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
