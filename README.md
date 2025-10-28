# React 19 + TypeScript Simple Web App

A simple React 19 application with TypeScript that fetches and displays static data from multiple APIs.

## Features

- 📸 **Photo Gallery**: Displays photos from Picsum Photos (static seeds)
- 😂 **Jokes**: Fetches jokes from Official Joke API
- 🔄 **Interactive**: Reorder photos and edit jokes
- 🎨 **Modern UI**: Beautiful gradient background with card-based layout

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router DOM

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Routes

- `/home` - Main page with photos and jokes
- `/` - Redirects to `/home`

## API Sources

- **Photos**: [Picsum Photos](https://picsum.photos/) - Static images using seed values
- **Jokes**: [Official Joke API](https://official-joke-api.appspot.com/) - Fixed joke IDs for consistent data
