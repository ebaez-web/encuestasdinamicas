// src/components/Survey/QuestionTypes/Scale1to10Question.jsx
import React from "react";
import "./QuestionTypes.css";

const Scale1to10Question = ({ question, onAnswer, disabled }) => {
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="question-content">
      <h2 className="survey-question">{question}</h2>

      <div className="rating-labels">
        <span>Poco</span>
        <span>Mucho</span>
      </div>

      <div className="rating-scale">
        {numbers.map((num) => (
          <button
            key={num}
            className="rating-button"
            onClick={() => onAnswer(num)}
            disabled={disabled}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Scale1to10Question;
