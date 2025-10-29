"use client";

import { useState } from "react";
import { Joke } from "../../types";
import { JokeCard } from "./JokeCard";
import "./JokesList.css";

interface JokesListProps {
  initialJokes: Joke[];
}

export function JokesList({ initialJokes }: JokesListProps) {
  const [jokes, setJokes] = useState<Joke[]>(initialJokes);

  const handleJokeUpdate = (
    jokeId: number,
    setup: string,
    punchline: string
  ) => {
    const updatedJokes = jokes.map((j) =>
      j.id === jokeId ? { ...j, setup, punchline } : j
    );
    setJokes(updatedJokes);
  };

  return (
    <section className="section">
      <h2>😂 Jokes</h2>
      <p className="subtitle">Click on a joke to edit it</p>
      <div className="jokes-list">
        {jokes.map((joke) => (
          <JokeCard key={joke.id} joke={joke} onUpdate={handleJokeUpdate} />
        ))}
      </div>
    </section>
  );
}
