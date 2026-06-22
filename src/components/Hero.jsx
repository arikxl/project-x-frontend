import React from 'react';

const Hero = () => {
  return (
    <section className="axl-hero">
      <div className="axl-hero-content">
        <h1 className="axl-hero-title">
          Showcase Your <span className="text-gradient">Code</span> to the World
        </h1>
        <p className="axl-hero-subtitle">
          The ultimate platform for developers to share their best projects,
          connect with peers, and build a professional portfolio that stands out.
        </p>
        <div className="axl-hero-actions">
          <button className="axl-btn">Explore Projects</button>
          <button className="axl-btn-secondary">Learn More</button>
        </div>
      </div>

      <div className="axl-hero-visual">
        <div className="axl-hero-img-container">
          {/* ה-GIF שלך */}
          <img src="/hero.gif" alt="Hero Animation" className="axl-hero-gif" />

          {/* אפקט הילה מאחורי ה-GIF כדי להוסיף עומק */}
          <div className="axl-hero-glow"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;