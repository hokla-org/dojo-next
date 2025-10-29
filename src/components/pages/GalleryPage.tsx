"use client";

import { Photo } from "@/types";
import "./PagesStyles.css";

interface GalleryPageProps {
  photos: Photo[];
}

export function GalleryPage({ photos }: GalleryPageProps) {
  return (
    <div className="page-container">
      <h1>📸 Photo Gallery</h1>
      <p className="page-description">
        Static gallery of beautiful images
      </p>
      <div className="gallery-grid">
        {photos.map((photo) => (
          <div key={photo.id} className="gallery-card">
            <img src={photo.url} alt={photo.title} className="gallery-image" />
            <p className="gallery-title">{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

