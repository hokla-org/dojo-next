"use client";

import { fetchPokemon } from "@/api/api";
import { Pokemon } from "@/types";
import { useEffect, useState } from "react";
import { ErrorMessage, Loading } from "../common";
import "./PagesStyles.css";

export function PokemonPage() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPokemon()
      .then(setPokemon)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loading message="Loading pokemons..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="page-container">
      <h1>⚡ Pokémon Collection</h1>
      <p className="page-description">
        Server-side rendered Pokémon with their stats
      </p>
      <div className="pokemon-grid">
        {pokemon.map((p) => (
          <div key={p.id} className="pokemon-card">
            <img src={p.imageUrl} alt={p.name} className="pokemon-image" />
            <h3 className="pokemon-name">{p.name}</h3>
            <p className="pokemon-stat">Weight: {p.weight / 10} kg</p>
          </div>
        ))}
      </div>
    </div>
  );
}
