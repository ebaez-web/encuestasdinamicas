// src/components/Survey/QuestionTypes/YesNoQuestion.jsx
import React from "react";
import "./QuestionTypes.css";

const YesNoQuestion = ({ question, onAnswer, disabled }) => {
  return (
    <div className="question-content">
      <h2 className="survey-question">{question}</h2>

      <div className="thumbs-container">
        <button
          className="thumb-button"
          onClick={() => onAnswer("si")}
          disabled={disabled}
        >
          <span className="thumb-icon">👍</span>
          <span className="thumb-label">Sí</span>
        </button>

        <button
          className="thumb-button"
          onClick={() => onAnswer("no")}
          disabled={disabled}
        >
          <span className="thumb-icon">👎</span>
          <span className="thumb-label">No</span>
        </button>
      </div>
    </div>
  );
};

export default YesNoQuestion;
