import { fetchPhotos } from "@/api/api";
import { GalleryPage } from "@/components/pages";

// Force static generation - page is built at build time and never changes
export const dynamic = "force-static";

export default async function Gallery() {
  // Static data fetching at build time
  const photos = await fetchPhotos();

  return <GalleryPage photos={photos} />;
}

