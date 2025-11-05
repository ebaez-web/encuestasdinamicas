// src/services/surveyResponseService.js
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";

/**
 * Guarda una respuesta de encuesta
 * @param {string} surveyId - ID de la encuesta
 * @param {object} answer - Respuesta del usuario
 */
export const saveSurveyResponse = async (surveyId, answer) => {
  try {
    const responseData = {
      surveyId,
      answer,
      timestamp: new Date().toISOString(),
      createdAt: new Date(),
    };

    const docRef = await addDoc(
      collection(db, "survey-responses"),
      responseData
    );
    console.log("✅ Respuesta guardada con ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("❌ Error al guardar respuesta:", error);
    throw error;
  }
};

/**
 * Obtiene todas las respuestas de una encuesta específica
 * @param {string} surveyId - ID de la encuesta
 */
export const getResponsesBySurvey = async (surveyId) => {
  try {
    const q = query(
      collection(db, "survey-responses"),
      where("surveyId", "==", surveyId)
    );

    const querySnapshot = await getDocs(q);
    const responses = [];

    querySnapshot.forEach((doc) => {
      responses.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    console.log(
      `📊 ${responses.length} respuestas encontradas para ${surveyId}`
    );
    return responses;
  } catch (error) {
    console.error("Error al obtener respuestas:", error);
    throw error;
  }
};

/**
 * Obtiene estadísticas de una encuesta
 * @param {string} surveyId - ID de la encuesta
 */
export const getSurveyStats = async (surveyId) => {
  try {
    const responses = await getResponsesBySurvey(surveyId);

    // Contar respuestas por opción
    const stats = {};
    responses.forEach((response) => {
      const answer = response.answer;
      stats[answer] = (stats[answer] || 0) + 1;
    });

    return {
      total: responses.length,
      breakdown: stats,
    };
  } catch (error) {
    console.error("Error al calcular estadísticas:", error);
    throw error;
  }
};
