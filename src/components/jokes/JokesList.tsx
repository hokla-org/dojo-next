import { Joke } from "../../types";
import { JokeCard } from "./JokeCard";
import "./JokesList.css";

interface JokesListProps {
  jokes: Joke[];
  onUpdate: (jokes: Joke[]) => void;
}

export function JokesList({ jokes, onUpdate }: JokesListProps) {
  const handleJokeUpdate = (
    jokeId: number,
    setup: string,
    punchline: string
  ) => {
    const updatedJokes = jokes.map((j) =>
      j.id === jokeId ? { ...j, setup, punchline } : j
    );
    onUpdate(updatedJokes);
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
