"use client";

import { fetchJokes } from "@/api/api";
import { ErrorMessage, Loading } from "@/components/common";
import { JokesList } from "@/components/jokes";
import { Joke } from "@/types";
import { useEffect, useState } from "react";
import "./PagesStyles.css";

export function JokesPage() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchJokes()
      .then(setJokes)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loading message="Loading jokes..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="page-container">
      <h1>😂 Jokes Collection</h1>
      <p className="page-description">Click on any joke to edit it</p>
      <JokesList initialJokes={jokes} />
    </div>
  );
}
