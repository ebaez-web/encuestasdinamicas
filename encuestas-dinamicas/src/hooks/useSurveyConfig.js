// src/hooks/useSurveyConfig.js
import { useState, useEffect } from "react";
import { subscribeToConfigChanges } from "../services/configService";

/**
 * Hook que escucha cambios en la configuración de encuesta activa en tiempo real
 * @returns {object} { config, loading, error }
 */
export const useSurveyConfig = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("🔄 Iniciando escucha de configuración...");

    // Suscribirse a cambios en tiempo real
    const unsubscribe = subscribeToConfigChanges((newConfig) => {
      console.log("📡 Nueva configuración recibida (RAW):", newConfig);

      // 🔍 Verificar la estructura completa
      console.log("📋 Estructura del config:", {
        surveyId: newConfig?.surveyId,
        title: newConfig?.title,
        questionType: newConfig?.questionType,
        options: newConfig?.options,
        todasLasKeys: Object.keys(newConfig || {}),
      });

      // Transformar si es necesario
      const processedConfig = newConfig
        ? {
            surveyId: newConfig.surveyId || newConfig.id,
            title: newConfig.title || newConfig.question,
            questionType: newConfig.questionType?.toLowerCase().trim(),
            options: newConfig.options || [],
            ...newConfig, // mantener otros campos
          }
        : null;

      console.log("✅ Config procesado:", processedConfig);
      setConfig(processedConfig);
      setLoading(false);
    });

    // Cleanup: cancelar suscripción cuando el componente se desmonte
    return () => {
      console.log("🔌 Desconectando escucha de configuración");
      unsubscribe();
    };
  }, []);

  return { config, loading, error };
};
