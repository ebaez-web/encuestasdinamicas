// src/components/Survey/DynamicSurvey.jsx
import React, { useState } from "react";
import { useSurveyConfig } from "../../hooks/useSurveyConfig";
import { saveSurveyResponse } from "../../services/surveyResponseService";
import YesNoQuestion from "./QuestionTypes/YesNoQuestion";
import Scale1to10Question from "./QuestionTypes/Scale1to10Question";
import StarsQuestion from "./QuestionTypes/StarsQuestion";
import OptionsQuestion from "./QuestionTypes/OptionsQuestion";
import AdScreen from "./AdScreen";
import CountdownAdScreen from "./CountdownAdScreen";
import "./DynamicSurvey.css";

const DynamicSurvey = () => {
  const { config, loading } = useSurveyConfig();
  const [showThanks, setShowThanks] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnswer = async (answer) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      await saveSurveyResponse(config.surveyId, answer);
      setShowThanks(true);

      setTimeout(() => {
        setShowThanks(false);
        setIsSubmitting(false);
      }, 3000);
    } catch (error) {
      console.error("Error al guardar respuesta:", error);
      alert("Hubo un error al guardar tu respuesta. Intenta de nuevo.");
      setIsSubmitting(false);
    }
  };

  const renderContent = () => {
    if (!config) return null;

    // 🆕 Si es countdown
    if (config.type === "countdown") {
      return <CountdownAdScreen config={config} />;
    }

    // 🆕 Si es anuncio normal
    if (config.type === "ad") {
      return <AdScreen config={config} />;
    }

    // Si es encuesta, mostrar pregunta según tipo
    const { questionType, title, options } = config;

    switch (questionType) {
      case "yesno":
        return (
          <YesNoQuestion
            question={title}
            onAnswer={handleAnswer}
            disabled={isSubmitting}
          />
        );

      case "scale1to10":
        return (
          <Scale1to10Question
            question={title}
            onAnswer={handleAnswer}
            disabled={isSubmitting}
          />
        );

      case "stars":
        return (
          <StarsQuestion
            question={title}
            onAnswer={handleAnswer}
            disabled={isSubmitting}
          />
        );

      case "options":
        return (
          <OptionsQuestion
            question={title}
            options={options || []}
            onAnswer={handleAnswer}
            disabled={isSubmitting}
          />
        );

      default:
        return (
          <StarsQuestion
            question={title}
            onAnswer={handleAnswer}
            disabled={isSubmitting}
          />
        );
    }
  };

  if (loading) {
    return (
      <div className="survey-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Cargando contenido...</p>
        </div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="survey-container">
        <div className="error">
          <h2>⚠️ No hay contenido activo</h2>
          <p>Por favor, contacta al administrador.</p>
        </div>
      </div>
    );
  }

  if (showThanks) {
    return (
      <div className="survey-container">
        <div className="thank-you-screen">
          <div className="success-icon">✅</div>
          <h1>¡Gracias por participar!</h1>
          <p>Tu opinión es muy valiosa</p>
          <div className="emoji">🎉</div>
          <p className="restart-text">Reiniciando en 3 segundos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="survey-container">
      <div className="survey-header">
        <img
          src="https://raw.githubusercontent.com/ebaez-web/ampes.encuestas/refs/heads/main/img/ampes_Logo.png"
          alt="AMPES"
          className="survey-logo"
        />
      </div>

      <div className="survey-content">{renderContent()}</div>

      <div className="survey-footer"></div>
    </div>
  );
};

export default DynamicSurvey;
