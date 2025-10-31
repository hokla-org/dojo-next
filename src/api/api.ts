import { Joke, Photo, Pokemon } from "../types";
import { simulateLoading } from "./simulateLoading";

const POKEMON_IDS = [1, 4, 7, 25, 133];
const JOKE_IDS = [1, 2, 3];

export async function fetchPhotos(): Promise<Photo[]> {
  const photoIds = await fetch(
    "http://www.randomnumberapi.com/api/v1.0/random?min=1&max=5&count=5",
    {
      cache: "no-store",
    }
  ).then((res) => res.json());

  await simulateLoading("photos");
  return photoIds.map((id: number) => ({
    id: id,
    albumId: id,
    title: `Photo ${id}`,
    url: `https://picsum.photos/seed/${id}/600/400`,
    thumbnailUrl: `https://picsum.photos/seed/${id}/200/200`,
  }));
}

export async function fetchJokes(): Promise<Joke[]> {
  const promises = JOKE_IDS.map((id: number) =>
    fetch(`https://official-joke-api.appspot.com/jokes/${id}`, {
      cache: "no-store",
    }).then((res) => res.json())
  );
  const jokes = await Promise.all(promises);

  await simulateLoading("jokes");
  return jokes as Joke[];
}

export async function fetchPokemon(): Promise<Pokemon[]> {
  const promises = POKEMON_IDS.map((id) =>
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
      cache: "no-store",
    }).then((res) => res.json())
  );
  const pokemonData = await Promise.all(promises);

  await simulateLoading("pokemon");
  return pokemonData.map((p) => ({
    id: p.id,
    name: p.name,
    weight: p.weight,
    imageUrl: p.sprites.front_default,
  }));
}
