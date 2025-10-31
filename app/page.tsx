import Link from "next/link";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">🎨 Welcome to Dojo Next</h1>
        <p className="home-description">
          Explore different rendering strategies in Next.js
        </p>

        <nav className="home-nav">
          <Link href="/jokes" className="nav-card">
            <span className="nav-icon">😂</span>
            <h2>Jokes</h2>
            <p>Client-side rendering</p>
          </Link>

          <Link href="/pokemon" className="nav-card">
            <span className="nav-icon">⚡</span>
            <h2>Pokémon</h2>
            <p>Server-side rendering</p>
          </Link>

          <Link href="/gallery" className="nav-card">
            <span className="nav-icon">📸</span>
            <h2>Gallery</h2>
            <p>Static generation</p>
          </Link>
        </nav>
      </div>
    </div>
  );
}
