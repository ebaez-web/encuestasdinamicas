// src/components/Survey/CountdownAdScreen.jsx
import React, { useState, useEffect } from "react";
import "./CountdownAdScreen.css";

const CountdownAdScreen = ({ config }) => {
  const { title, subtitle, imageUrl, countdownMinutes = 5, badge } = config;

  // Calcular tiempo objetivo (X minutos desde ahora)
  const [targetTime] = useState(() => {
    return Date.now() + countdownMinutes * 60 * 1000;
  });

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = targetTime - Date.now();

    if (difference <= 0) {
      return { minutes: 0, seconds: 0 };
    }

    return {
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  const formatTime = (num) => String(num).padStart(2, "0");

  return (
    <div className="countdown-ad-screen">
      {/* Contenido con título y countdown */}
      <div className="countdown-content">
        {title && <h1 className="countdown-title">{title}</h1>}
        {/* Banner grande arriba */}
        {imageUrl && (
          <div className="countdown-banner">
            <img
              src={imageUrl}
              alt={title}
              className="countdown-banner-image"
            />
          </div>
        )}

        {/* Timer más pequeño */}
        <div className="countdown-timer-small">
          <span className="countdown-time">
            {formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
          </span>
        </div>

        {subtitle && <p className="countdown-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
};

export default CountdownAdScreen;
