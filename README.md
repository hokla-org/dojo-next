# Dojo Next.js

Simple Next.js application with TypeScript that displays photos and jokes.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## About

This Next.js application demonstrates different rendering strategies:

- **Client-side rendering** (Jokes page)
- **Server-side rendering** (Pokémon page)
- **Static generation** (Gallery page)

All API calls have a simulated 10-second delay to demonstrate loading states.

## Pages

1. **Home** (`/`) - Static navigation page
2. **Jokes** (`/jokes`) - Client-side rendered, editable jokes
3. **Pokémon** (`/pokemon`) - Server-side rendered Pokémon data with stats
4. **Gallery** (`/gallery`) - Statically generated photo gallery

## Project Structure

- `/app` - Next.js App Router pages
  - `/jokes` - Client-side page
  - `/pokemon` - Server-side page with loading state
  - `/gallery` - Static page
- `/src/components` - React components
  - `/pages` - Page-level client components
  - `/jokes` - Joke-related components
  - `/common` - Shared components (Loading, ErrorMessage)
- `/src/api` - API functions with 10s delay
- `/src/types` - TypeScript type definitions

## Build

To create a production build:

```bash
npm run build
npm start
```
