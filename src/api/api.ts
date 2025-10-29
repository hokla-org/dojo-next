import { Joke, Photo, Pokemon } from "../types";
import { simulateLoading } from "./simulateLoading";

const PHOTO_IDS = [1, 2, 3, 4, 5];
const POKEMON_IDS = [1, 4, 7, 25, 133];

export async function fetchPhotos(): Promise<Photo[]> {
  await simulateLoading();
  return PHOTO_IDS.map((id) => ({
    id: id,
    albumId: id,
    title: `Photo ${id}`,
    url: `https://picsum.photos/seed/${id}/600/400`,
    thumbnailUrl: `https://picsum.photos/seed/${id}/200/200`,
  }));
}

export async function fetchJokes(): Promise<Joke[]> {
  const jokeIds = [1, 2, 3];
  const promises = jokeIds.map((id) =>
    fetch(`https://official-joke-api.appspot.com/jokes/${id}`, {
      cache: "no-store",
    }).then((res) => res.json())
  );
  const jokes = await Promise.all(promises);

  await simulateLoading();
  return jokes as Joke[];
}

export async function fetchPokemon(): Promise<Pokemon[]> {
  const promises = POKEMON_IDS.map((id) =>
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
      cache: "no-store",
    }).then((res) => res.json())
  );
  const pokemonData = await Promise.all(promises);

  await simulateLoading();
  return pokemonData.map((p) => ({
    id: p.id,
    name: p.name,
    weight: p.weight,
    imageUrl: p.sprites.front_default,
  }));
}
