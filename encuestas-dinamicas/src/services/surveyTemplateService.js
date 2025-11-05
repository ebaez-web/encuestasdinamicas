// src/services/surveyTemplateService.js
import {
  collection,
  getDocs,
  query,
  orderBy,
  doc,
  getDoc,
} from "firebase/firestore";
import { db } from "../firebase";

/**
 * Obtiene todas las plantillas de encuestas disponibles
 */
export const getAllSurveyTemplates = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "survey-templates"));
    const templates = [];

    querySnapshot.forEach((doc) => {
      templates.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    // Ordenar manualmente por el campo 'order'
    templates.sort((a, b) => (a.order || 0) - (b.order || 0));

    console.log(`📋 ${templates.length} templates encontrados`);
    return templates;
  } catch (error) {
    console.error("Error al obtener templates:", error);
    throw error;
  }
};

/**
 * Obtiene un template específico por su ID
 * @param {string} surveyId - ID del template
 */
export const getSurveyTemplate = async (surveyId) => {
  try {
    const docRef = doc(db, "survey-templates", surveyId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
      };
    } else {
      console.warn(`Template ${surveyId} no encontrado`);
      return null;
    }
  } catch (error) {
    console.error("Error al obtener template:", error);
    throw error;
  }
};
