import { Photo, Joke, User, AppData } from '../types';

// Using JSONPlaceholder API with fixed IDs to ensure static data
const PHOTO_IDS = [1, 2, 3, 4, 5];
const USER_IDS = [1, 2, 3];

export async function fetchPhotos(): Promise<Photo[]> {
  const promises = PHOTO_IDS.map(id =>
    fetch(`https://jsonplaceholder.typicode.com/photos/${id}`).then(res => res.json())
  );
  return Promise.all(promises);
}

export async function fetchUsers(): Promise<User[]> {
  const promises = USER_IDS.map(id =>
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json())
  );
  return Promise.all(promises);
}

// Using fixed joke IDs from the official-joke-api
export async function fetchJokes(): Promise<Joke[]> {
  // Fetching specific jokes by ID to ensure static data
  const jokeIds = [1, 2, 3];
  const promises = jokeIds.map(id =>
    fetch(`https://official-joke-api.appspot.com/jokes/${id}`).then(res => res.json())
  );
  return Promise.all(promises);
}

export async function fetchAllData(): Promise<AppData> {
  const [photos, jokes, users] = await Promise.all([
    fetchPhotos(),
    fetchJokes(),
    fetchUsers(),
  ]);

  return { photos, jokes, users };
}

