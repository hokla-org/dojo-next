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

## Migration Notes

This app has been migrated from Vite + React to Next.js:
- Using Next.js 15 with App Router
- All components remain client-side for now
- API calls are handled client-side
- CSS modules and styles are imported directly

## Project Structure

- `/app` - Next.js app router pages and layouts
- `/src/components` - React components
- `/src/api` - API functions
- `/src/types` - TypeScript type definitions

## Build

To create a production build:

```bash
npm run build
npm start
```
