export interface Photo {
  id: number;
  albumId: number;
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

export interface Pokemon {
  id: number;
  name: string;
  weight: number;
  imageUrl: string;
}
