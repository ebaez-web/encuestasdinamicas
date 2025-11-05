// src/components/Survey/QuestionTypes/StarsQuestion.jsx
import React, { useState } from "react";
import "./QuestionTypes.css";

const StarsQuestion = ({ question, onAnswer, disabled }) => {
  const [hoveredStar, setHoveredStar] = useState(0);

  const handleClick = (stars) => {
    onAnswer(stars);
  };

  return (
    <div className="question-content">
      <h2 className="survey-question">{question}</h2>

      <div className="stars-container">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className={`star-button ${hoveredStar >= star ? "hovered" : ""}`}
            onClick={() => handleClick(star)}
            onMouseEnter={() => setHoveredStar(star)}
            onMouseLeave={() => setHoveredStar(0)}
            disabled={disabled}
          >
            <span className="star-icon">
              {hoveredStar >= star ? "⭐" : "☆"}
            </span>
          </button>
        ))}
      </div>

      <p className="stars-hint">Selecciona de 1 a 5 estrellas</p>
    </div>
  );
};

export default StarsQuestion;
