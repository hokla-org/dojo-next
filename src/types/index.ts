export interface Photo {
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export interface Joke {
  id: number;
  type: string;
  setup: string;
  punchline: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
}

export interface AppData {
  photos: Photo[];
  jokes: Joke[];
  users: User[];
}

