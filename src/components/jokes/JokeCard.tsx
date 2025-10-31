"use client";

import { Joke } from "@/types";
import { useState } from "react";

interface JokeCardProps {
  joke: Joke;
  onUpdate: (jokeId: number, setup: string, punchline: string) => void;
}

export function JokeCard({ joke, onUpdate }: JokeCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState({
    setup: joke.setup,
    punchline: joke.punchline,
  });

  const handleStartEdit = () => {
    setIsEditing(true);
    setEditedText({ setup: joke.setup, punchline: joke.punchline });
  };

  const handleSave = () => {
    onUpdate(joke.id, editedText.setup, editedText.punchline);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedText({ setup: joke.setup, punchline: joke.punchline });
  };

  return (
    <div className="joke-card">
      {isEditing ? (
        <div className="joke-edit-form">
          <input
            type="text"
            value={editedText.setup}
            onChange={(e) =>
              setEditedText({ ...editedText, setup: e.target.value })
            }
            placeholder="Setup"
            className="joke-input"
          />
          <input
            type="text"
            value={editedText.punchline}
            onChange={(e) =>
              setEditedText({
                ...editedText,
                punchline: e.target.value,
              })
            }
            placeholder="Punchline"
            className="joke-input"
          />
          <div className="joke-buttons">
            <button onClick={handleSave} className="btn-save">
              Save
            </button>
            <button onClick={handleCancel} className="btn-cancel">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div onClick={handleStartEdit} className="joke-content">
          <p className="joke-setup">{joke.setup}</p>
          <p className="joke-punchline">{joke.punchline}</p>
          <span className="joke-type">{joke.type}</span>
        </div>
      )}
    </div>
  );
}
