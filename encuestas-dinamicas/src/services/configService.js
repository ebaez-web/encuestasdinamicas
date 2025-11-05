// src/services/configService.js
import { doc, getDoc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

/**
 * Obtiene la configuración actual del contenido activo (encuesta o anuncio)
 */
export const getCurrentSurveyConfig = async () => {
  try {
    const docRef = doc(db, "config", "current-survey");
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const configData = docSnap.data();

      // Si hay surveyId/contentId, obtener el template completo
      if (configData.surveyId) {
        const templateRef = doc(db, "survey-templates", configData.surveyId);
        const templateSnap = await getDoc(templateRef);

        if (templateSnap.exists()) {
          const templateData = templateSnap.data();
          // Combinar config con template
          return {
            ...configData,
            ...templateData,
          };
        }
      }

      return configData;
    } else {
      console.warn("No hay configuración de contenido activo");
      return null;
    }
  } catch (error) {
    console.error("Error al obtener configuración:", error);
    throw error;
  }
};

/**
 * Actualiza el contenido activo (encuesta o anuncio)
 * @param {string} contentId - ID del contenido a activar (survey-1, ad-1, etc.)
 * @param {string} title - Título del contenido
 */
export const updateCurrentSurvey = async (contentId, title) => {
  try {
    const docRef = doc(db, "config", "current-survey");
    await setDoc(docRef, {
      surveyId: contentId, // Mantener nombre por compatibilidad
      title,
      lastUpdated: new Date().toISOString(),
    });
    console.log("✅ Contenido actualizado:", contentId);
    return true;
  } catch (error) {
    console.error("❌ Error al actualizar contenido:", error);
    throw error;
  }
};

/**
 * Escucha cambios en tiempo real de la configuración
 * @param {Function} callback - Función que se ejecuta cuando hay cambios
 */
export const subscribeToConfigChanges = (callback) => {
  const docRef = doc(db, "config", "current-survey");

  const unsubscribe = onSnapshot(
    docRef,
    async (docSnap) => {
      if (docSnap.exists()) {
        console.log("📡 Configuración actualizada en tiempo real");
        const configData = docSnap.data();

        // Obtener el template completo (encuesta o anuncio)
        if (configData.surveyId) {
          try {
            const templateRef = doc(
              db,
              "survey-templates",
              configData.surveyId
            );
            const templateSnap = await getDoc(templateRef);

            if (templateSnap.exists()) {
              const templateData = templateSnap.data();
              const fullConfig = {
                ...configData,
                ...templateData,
              };

              console.log("✅ Config completo:", fullConfig);
              console.log("📌 Tipo de contenido:", fullConfig.type || "survey");

              callback(fullConfig);
              return;
            } else {
              console.warn("⚠️ Template no encontrado:", configData.surveyId);
            }
          } catch (error) {
            console.error("Error al obtener template:", error);
          }
        }

        // Si no hay surveyId o hubo error, devolver solo configData
        callback(configData);
      } else {
        console.warn("⚠️ No existe documento de configuración");
        callback(null);
      }
    },
    (error) => {
      console.error("Error en suscripción:", error);
      callback(null);
    }
  );

  return unsubscribe;
};
