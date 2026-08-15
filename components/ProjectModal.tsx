"use client";

import { useEffect } from "react";

export interface GraphicProject {
  id: string;
  imageSrc: string;
  aspectRatio: number; // width / height
  title?: string;
  neonColor?: string;
}

export default function ProjectModal({
  project,
  onClose,
}: {
  project: GraphicProject | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="artwork-lightbox-backdrop"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-label="Enlarged Artwork"
    >
      <div className="artwork-lightbox-container" onClick={(e) => e.stopPropagation()}>
        {/* Floating Close Button */}
        <button className="artwork-lightbox-close" onClick={onClose} aria-label="Close image">
          CLOSE ×
        </button>

        {/* Pure Original Resolution Image Showcase */}
        <div className="artwork-image-wrapper">
          <img
            src={project.imageSrc}
            alt={project.title || "Graphic Design Artwork"}
            className="artwork-full-image"
          />
        </div>
      </div>
    </div>
  );
}
