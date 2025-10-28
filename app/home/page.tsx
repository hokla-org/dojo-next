"use client";

import { ErrorMessage, Loading } from "@/components/common";
import { JokesList } from "@/components/jokes";
import { PhotoGallery } from "@/components/photos";
import { useAppData } from "@/hooks/useAppData";
import { Joke, Photo } from "@/types";
import "../Home.css";

export default function Home() {
  const { data, loading, error, setData } = useAppData();

  const handlePhotosReorder = (newPhotos: Photo[]) => {
    if (!data) return;
    setData({ ...data, photos: newPhotos });
  };

  const handleJokesUpdate = (newJokes: Joke[]) => {
    if (!data) return;
    setData({ ...data, jokes: newJokes });
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!data) {
    return <div className="container">No data available</div>;
  }

  return (
    <div className="container">
      <h1>Welcome to the Home Page</h1>

      <PhotoGallery photos={data.photos} onReorder={handlePhotosReorder} />

      <JokesList jokes={data.jokes} onUpdate={handleJokesUpdate} />
    </div>
  );
}
