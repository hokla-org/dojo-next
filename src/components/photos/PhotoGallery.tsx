import { Photo } from "../../types";
import { PhotoCard } from "./PhotoCard";
import "./PhotoGallery.css";

interface PhotoGalleryProps {
  photos: Photo[];
  onReorder: (photos: Photo[]) => void;
}

export function PhotoGallery({ photos, onReorder }: PhotoGalleryProps) {
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newPhotos = [...photos];
    [newPhotos[index], newPhotos[index - 1]] = [
      newPhotos[index - 1],
      newPhotos[index],
    ];
    onReorder(newPhotos);
  };

  const handleMoveDown = (index: number) => {
    if (index === photos.length - 1) return;
    const newPhotos = [...photos];
    [newPhotos[index], newPhotos[index + 1]] = [
      newPhotos[index + 1],
      newPhotos[index],
    ];
    onReorder(newPhotos);
  };

  return (
    <section className="section">
      <h2>📸 Photos</h2>
      <p className="subtitle">Reorder photos using the arrow buttons</p>
      <div className="photos-grid">
        {photos.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            index={index}
            totalPhotos={photos.length}
            onMoveUp={handleMoveUp}
            onMoveDown={handleMoveDown}
          />
        ))}
      </div>
    </section>
  );
}
