"use cache";

import { fetchPhotos } from "@/api/api";
import { GalleryPage } from "@/components/pages";

export default async function Gallery() {
  const photos = await fetchPhotos();

  return <GalleryPage photos={photos} />;
}
