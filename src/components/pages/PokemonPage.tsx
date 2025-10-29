"use client";

import { Pokemon } from "@/types";
import "./PagesStyles.css";

interface PokemonPageProps {
  pokemon: Pokemon[];
}

export function PokemonPage({ pokemon }: PokemonPageProps) {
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

