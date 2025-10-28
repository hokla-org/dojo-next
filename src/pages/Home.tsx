import { useState, useEffect } from 'react';
import { fetchAllData } from '../api/api';
import { AppData, Photo, Joke } from '../types';
import './Home.css';

export function Home() {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingJoke, setEditingJoke] = useState<number | null>(null);
  const [editedText, setEditedText] = useState({ setup: '', punchline: '' });

  useEffect(() => {
    fetchAllData()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handlePhotoOrderUp = (index: number) => {
    if (!data || index === 0) return;
    const newPhotos = [...data.photos];
    [newPhotos[index], newPhotos[index - 1]] = [newPhotos[index - 1], newPhotos[index]];
    setData({ ...data, photos: newPhotos });
  };

  const handlePhotoOrderDown = (index: number) => {
    if (!data || index === data.photos.length - 1) return;
    const newPhotos = [...data.photos];
    [newPhotos[index], newPhotos[index + 1]] = [newPhotos[index + 1], newPhotos[index]];
    setData({ ...data, photos: newPhotos });
  };

  const startEditingJoke = (joke: Joke) => {
    setEditingJoke(joke.id);
    setEditedText({ setup: joke.setup, punchline: joke.punchline });
  };

  const saveJoke = (jokeId: number) => {
    if (!data) return;
    const newJokes = data.jokes.map(j =>
      j.id === jokeId ? { ...j, ...editedText } : j
    );
    setData({ ...data, jokes: newJokes });
    setEditingJoke(null);
  };

  const cancelEdit = () => {
    setEditingJoke(null);
    setEditedText({ setup: '', punchline: '' });
  };

  if (loading) {
    return <div className="container loading">Loading...</div>;
  }

  if (error) {
    return <div className="container error">Error: {error}</div>;
  }

  if (!data) {
    return <div className="container">No data available</div>;
  }

  return (
    <div className="container">
      <h1>Welcome to the Home Page</h1>

      <section className="section">
        <h2>📸 Photos</h2>
        <p className="subtitle">Reorder photos using the arrow buttons</p>
        <div className="photos-grid">
          {data.photos.map((photo, index) => (
            <div key={photo.id} className="photo-card">
              <img src={photo.thumbnailUrl} alt={photo.title} />
              <p className="photo-title">{photo.title}</p>
              <div className="order-buttons">
                <button
                  onClick={() => handlePhotoOrderUp(index)}
                  disabled={index === 0}
                  aria-label="Move up"
                >
                  ↑
                </button>
                <span className="order-number">{index + 1}</span>
                <button
                  onClick={() => handlePhotoOrderDown(index)}
                  disabled={index === data.photos.length - 1}
                  aria-label="Move down"
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>😂 Jokes</h2>
        <p className="subtitle">Click on a joke to edit it</p>
        <div className="jokes-list">
          {data.jokes.map((joke) => (
            <div key={joke.id} className="joke-card">
              {editingJoke === joke.id ? (
                <div className="joke-edit-form">
                  <input
                    type="text"
                    value={editedText.setup}
                    onChange={(e) => setEditedText({ ...editedText, setup: e.target.value })}
                    placeholder="Setup"
                    className="joke-input"
                  />
                  <input
                    type="text"
                    value={editedText.punchline}
                    onChange={(e) => setEditedText({ ...editedText, punchline: e.target.value })}
                    placeholder="Punchline"
                    className="joke-input"
                  />
                  <div className="joke-buttons">
                    <button onClick={() => saveJoke(joke.id)} className="btn-save">
                      Save
                    </button>
                    <button onClick={cancelEdit} className="btn-cancel">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div onClick={() => startEditingJoke(joke)} className="joke-content">
                  <p className="joke-setup">{joke.setup}</p>
                  <p className="joke-punchline">{joke.punchline}</p>
                  <span className="joke-type">{joke.type}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>👥 Users</h2>
        <div className="users-list">
          {data.users.map((user) => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p>@{user.username}</p>
              <p className="user-email">{user.email}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

