import React, { useState } from 'react';

const Hero = () => {
  // סטייט לניהול מצב המודל (פתוח/סגור)
  const [isModalOpen, setIsModalOpen] = useState(false);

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
          <button
            className="axl-btn-secondary"
            onClick={() => setIsModalOpen(true)} // פתיחת המודל
          >
            Learn More
          </button>
        </div>
      </div>

      <div className="axl-hero-visual">
        <div className="axl-hero-img-container">
          <img src="/hero.gif" alt="Hero Animation" className="axl-hero-gif" />
          <div className="axl-hero-glow"></div>
        </div>
      </div>

      {/* --- חלון ה-Modal --- */}
      {isModalOpen && (
        <div className="axl-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div
            className="axl-modal-content"
            onClick={(e) => e.stopPropagation()} // מונע סגירה כשלוחצים בתוך החלון הלבן
          >
            <button className="axl-modal-close" onClick={() => setIsModalOpen(false)}>
              &times;
            </button>

            <h2 className="axl-modal-title">ברוכים הבאים / Welcome</h2>

            <div className="axl-modal-body">
              <div className="axl-feature">
                <span className="axl-feature-icon">🔐</span>
                <div className="axl-feature-text">
                  <p dir="rtl"><strong>התחברות קלה:</strong> כניסה מאובטחת ומהירה באמצעות חשבון הגוגל שלכם.</p>
                  <p dir="ltr"><strong>Easy Login:</strong> Fast and secure access using your Google account.</p>
                </div>
              </div>

              <div className="axl-feature">
                <span className="axl-feature-icon">🚀</span>
                <div className="axl-feature-text">
                  <p dir="rtl"><strong>שיתוף פרויקטים:</strong> העלו את העבודות שלכם, כולל תיאור וקישורים ישירים ל-GitHub.</p>
                  <p dir="ltr"><strong>Share Projects:</strong> Upload your work, complete with descriptions and direct GitHub links.</p>
                </div>
              </div>

              <div className="axl-feature">
                <span className="axl-feature-icon">🔍</span>
                <div className="axl-feature-text">
                  <p dir="rtl"><strong>חיפוש ופילטור:</strong> מצאו פרויקטים בקלות בעזרת סינון, מיון וחיפוש מתקדם לפי כותרת או תיאור.</p>
                  <p dir="ltr"><strong>Search & Filter:</strong> Easily find projects using advanced filtering, sorting, and text search.</p>
                </div>
              </div>

              <div className="axl-feature">
                <span className="axl-feature-icon">⭐</span>
                <div className="axl-feature-text">
                  <p dir="rtl"><strong>מועדפים:</strong> אהבתם פרויקט? הוסיפו אותו לרשימת המועדפים האישית שלכם.</p>
                  <p dir="ltr"><strong>Favorites:</strong> Loved a project? Save it directly to your personal favorites list.</p>
                </div>
              </div>

              <div className="axl-feature">
                <span className="axl-feature-icon">🚧</span>
                <div className="axl-feature-text">
                  <p dir="rtl"><strong>בקרוב:</strong> מערכת לייקים ותגובות כדי לתקשר ישירות עם המפתחים!</p>
                  <p dir="ltr"><strong>Coming Soon:</strong> Likes and comments system to interact with developers!</p>
                </div>
              </div>
            </div>

            <div className="axl-modal-footer">
              <button className="axl-btn" onClick={() => setIsModalOpen(false)}>
                הבנתי / Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;