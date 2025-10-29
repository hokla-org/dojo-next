import { fetchPhotos } from "@/api/api";
import { GalleryPage } from "@/components/pages";

export const dynamic = "force-static";

export default async function Gallery() {
  const photos = await fetchPhotos();

  return <GalleryPage photos={photos} />;
}
