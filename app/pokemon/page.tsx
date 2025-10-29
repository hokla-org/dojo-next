import { fetchPokemon } from "@/api/api";
import { PokemonPage } from "@/components/pages";

export default async function Pokemon() {
  // Server-side data fetching
  const pokemon = await fetchPokemon();

  return <PokemonPage pokemon={pokemon} />;
}
