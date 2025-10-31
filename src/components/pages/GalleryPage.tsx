"use client";

import { fetchPhotos } from "@/api/api";
import { Photo } from "@/types";
import { useEffect, useState } from "react";
import { ErrorMessage, Loading } from "../common";
import "./PagesStyles.css";

export function GalleryPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPhotos()
      .then(setPhotos)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loading message="Loading photos..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="page-container">
      <h1>📸 Photo Gallery</h1>
      <p className="page-description">Static gallery of beautiful images</p>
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
