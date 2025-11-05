// src/components/Survey/QuestionTypes/OptionsQuestion.jsx
import React from "react";
import "./QuestionTypes.css";

const OptionsQuestion = ({ question, options, onAnswer, disabled }) => {
  return (
    <div className="question-content">
      <h2 className="survey-question">{question}</h2>

      <div className="options-grid">
        {options.map((option, index) => (
          <button
            key={index}
            className="option-button"
            onClick={() => onAnswer(option)}
            disabled={disabled}
          >
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default OptionsQuestion;
