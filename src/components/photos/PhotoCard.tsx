import { Photo } from "../../types";

interface PhotoCardProps {
  photo: Photo;
  index: number;
  totalPhotos: number;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
}

export function PhotoCard({
  photo,
  index,
  totalPhotos,
  onMoveUp,
  onMoveDown,
}: PhotoCardProps) {
  return (
    <div className="photo-card">
      <img src={photo.thumbnailUrl} alt={photo.title} />
      <p className="photo-title">{photo.title}</p>
      <div className="order-buttons">
        <button
          onClick={() => onMoveUp(index)}
          disabled={index === 0}
          aria-label="Move up"
        >
          ↑
        </button>
        <span className="order-number">{index + 1}</span>
        <button
          onClick={() => onMoveDown(index)}
          disabled={index === totalPhotos - 1}
          aria-label="Move down"
        >
          ↓
        </button>
      </div>
    </div>
  );
}
