// src/components/Survey/AdScreen.jsx
import React, { useEffect } from "react";
import "./AdScreen.css";

const AdScreen = ({ config }) => {
  const { title, subtitle, description, imageUrl, duration } = config;

  // Auto-avanzar después de X segundos (opcional)
  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        console.log("⏭️ Anuncio terminado, esperando siguiente contenido...");
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  return (
    <div className="ad-screen">
      {imageUrl && (
        <div className="ad-image-container">
          <img src={imageUrl} alt={title} className="ad-image" />
        </div>
      )}

      <div className="ad-content">
        {title && <h1 className="ad-title">{title}</h1>}
        {subtitle && <h2 className="ad-subtitle">{subtitle}</h2>}
        {description && <p className="ad-description">{description}</p>}
      </div>
    </div>
  );
};

export default AdScreen;
