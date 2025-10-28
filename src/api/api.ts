import { AppData, Joke, Photo } from "../types";

// Using JSONPlaceholder API with fixed IDs to ensure static data
const PHOTO_IDS = [1, 2, 3, 4, 5];

export async function fetchPhotos(): Promise<Photo[]> {
  // Using fixed seed values to ensure static images
  return PHOTO_IDS.map((id) => ({
    id: id,
    albumId: id,
    title: `Photo ${id}`,
    url: `https://picsum.photos/seed/${id}/600/400`,
    thumbnailUrl: `https://picsum.photos/seed/${id}/200/200`,
  }));
}

// Using fixed joke IDs from the official-joke-api
export async function fetchJokes(): Promise<Joke[]> {
  // Fetching specific jokes by ID to ensure static data
  const jokeIds = [1, 2, 3];
  const promises = jokeIds.map((id) =>
    fetch(`https://official-joke-api.appspot.com/jokes/${id}`).then((res) =>
      res.json()
    )
  );
  return Promise.all(promises);
}

export async function fetchAllData(): Promise<AppData> {
  const [photos, jokes] = await Promise.all([fetchPhotos(), fetchJokes()]);

  return { photos, jokes };
}
