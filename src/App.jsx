import React, { useEffect, useRef, useState } from "react";
import "./App.css";

// Import local images
import hero1 from "./assets/hero1.jpg";
import hero2 from "./assets/hero2.jpg";
import hero3 from "./assets/hero3.png";
import featleft from "./assets/featleft.png";
import featcenter from "./assets/featcenter.png";
import featright from "./assets/featright.png";

const ASSETS = {
  hero: [hero1, hero2, hero3],
  featureLeft: featleft,
  featurecenter: featcenter,
  featureright: featright,
};

const HERO_AUTOPLAY_MS = 7000;
const HERO_TRANSITION_MS = 900;

function useInterval(callback, delay) {
  const savedRef = useRef();
  useEffect(() => {
    savedRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay == null) return;
    const id = setInterval(() => savedRef.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

export default function App() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [loading, setLoading] = useState(true);
  const dragRef = useRef(null);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  useInterval(() => {
    if (!isAutoplay) return;
    setHeroIndex((i) => (i + 1) % ASSETS.hero.length);
  }, HERO_AUTOPLAY_MS);

  const goToHero = (i) => {
    setHeroIndex(i % ASSETS.hero.length);
    setIsAutoplay(false);
    setTimeout(() => setIsAutoplay(true), 50);
  };

  // Drag logic
  useEffect(() => {
    const node = dragRef.current;
    if (!node) return;
    let startX = 0,
      baseX = 0;

    function onDown(e) {
      node.setPointerCapture(e.pointerId);
      setIsDragging(true);
      startX = e.clientX;
      baseX = dragX;
    }

    function onMove(e) {
      if (!isDragging) return;
      const delta = e.clientX - startX;
      setDragX(Math.max(-120, Math.min(120, baseX + delta)));
    }

    function onUp(e) {
      node.releasePointerCapture?.(e.pointerId);
      setIsDragging(false);
      setTimeout(() => setDragX(0), 300);
    }

    node.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      node.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragX, isDragging]);

  return (
    <div className="app-container">
      {/* Loader */}
      {loading && (
        <div className="loader-screen">
          <div className="loader-content">
            <div className="loader-text">Loading</div>
            <div className="loader-bar">
              <div className="loader-progress" />
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="header">
        <nav className="nav-links">
          <a href="#">About</a>
          <a href="#">News</a>
          <a href="#">Services</a>
          <a href="#">Our Team</a>
          <a href="#">Make Enquiry</a>
        </nav>
        <div className="header-actions">
          <button className="contact-button">Contact us →</button>
        </div>
      </header>

      {/* Hero Slider */}
      <section className="hero-section">
        <div className="hero-slider">
          {ASSETS.hero.map((src, i) => (
            <div
              key={i}
              className={`hero-slide ${heroIndex === i ? "active" : ""}`}
              style={{
                transition: `opacity ${HERO_TRANSITION_MS}ms ease, transform ${HERO_TRANSITION_MS}ms ease`,
              }}
            >
              <img src={src} alt={`hero-${i}`} />
            </div>
          ))}

          <div className="hero-overlay">
            <div className="hero-content">
              <div className="hero-subtitle">Welcome To Ten Twenty Farms</div>
              <h1 className="hero-title">
                From Our Farms
                <br />
                To Your Hands
              </h1>
            </div>
          </div>

          <div className="hero-thumbnails">
            {ASSETS.hero.map((_, i) => (
              <button
                key={i}
                onClick={() => goToHero(i)}
                className={`thumb-button ${i === heroIndex ? "active" : ""}`}
              >
                0{i + 1}
              </button>
            ))}
          </div>

          <div className="hero-nav">
            <button onClick={() => goToHero((heroIndex + ASSETS.hero.length - 1) % ASSETS.hero.length)}>‹</button>
            <button onClick={() => goToHero((heroIndex + 1) % ASSETS.hero.length)}>›</button>
          </div>
        </div>
      </section>

      {/* Quality Products */}
      <main className="main-section">
        <section className="quality-section">
          <h2>Quality Products</h2>
          <p className="quality-desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <div className="quality-panels">
            <div className="panel-left">
              <img src={ASSETS.featureLeft} alt="left" />
            </div>
            <div className="panel-center" ref={dragRef} style={{ transform: `translateX(${dragX}px) rotate(${dragX / 12}deg)` }}>
              <img src={ASSETS.featurecenter} alt="center" />
            </div>
            <div className="panel-right">
              <img src={ASSETS.featureright} alt="right" />
            </div>
          </div>
        </section>
      </main>

      
    </div>
  );
}
