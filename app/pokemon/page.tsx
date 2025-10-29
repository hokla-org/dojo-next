import { fetchPokemon } from "@/api/api";
import { PokemonPage } from "@/components/pages";

export default async function Pokemon() {
  const pokemonList = await fetchPokemon();

  return <PokemonPage pokemonList={pokemonList} />;
}
