// src/components/Admin/AdminPanel.jsx
import React, { useState, useEffect } from "react";
import { getAllSurveyTemplates } from "../../services/surveyTemplateService";
import {
  getCurrentSurveyConfig,
  updateCurrentSurvey,
} from "../../services/configService";
import {
  getResponsesBySurvey,
  getSurveyStats,
} from "../../services/surveyResponseService";
import "./AdminPanel.css";

const AdminPanel = () => {
  const [templates, setTemplates] = useState([]);
  const [currentConfig, setCurrentConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [selectedSurvey, setSelectedSurvey] = useState("");
  const [stats, setStats] = useState(null);
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [templatesData, configData] = await Promise.all([
        getAllSurveyTemplates(),
        getCurrentSurveyConfig(),
      ]);

      setTemplates(templatesData);
      setCurrentConfig(configData);

      if (configData) {
        setSelectedSurvey(configData.surveyId);
      }

      setLoading(false);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("Error al cargar datos. Verifica la consola.");
      setLoading(false);
    }
  };

  const handleActivateSurvey = async () => {
    if (!selectedSurvey) {
      alert("Por favor selecciona una encuesta");
      return;
    }

    const template = templates.find((t) => t.id === selectedSurvey);
    if (!template) {
      alert("Encuesta no encontrada");
      return;
    }

    setUpdating(true);
    try {
      await updateCurrentSurvey(template.id, template.title);
      alert(`✅ Encuesta activada: ${template.title}`);
      await loadData();
    } catch (error) {
      console.error("Error al activar encuesta:", error);
      alert("Error al activar encuesta. Verifica la consola.");
    } finally {
      setUpdating(false);
    }
  };

  const handleViewStats = async () => {
    if (!currentConfig) {
      alert("No hay encuesta activa");
      return;
    }

    try {
      setLoading(true);
      const statsData = await getSurveyStats(currentConfig.surveyId);
      setStats(statsData);
      setShowStats(true);
      setLoading(false);
    } catch (error) {
      console.error("Error al obtener estadísticas:", error);
      alert("Error al obtener estadísticas");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Cargando panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>🎛️ Panel de Administración</h1>
        <p>Gestiona las encuestas del evento</p>
      </div>

      {/* Encuesta Activa */}
      <div className="admin-card">
        <h2>📊 Encuesta Activa</h2>
        {currentConfig ? (
          <div className="current-survey">
            <div className="survey-badge active">{currentConfig.surveyId}</div>
            <h3>{currentConfig.title}</h3>
            <p className="update-time">
              Última actualización:{" "}
              {new Date(currentConfig.lastUpdated).toLocaleString("es-MX")}
            </p>
            <button onClick={handleViewStats} className="btn btn-secondary">
              Ver Estadísticas
            </button>
          </div>
        ) : (
          <p className="no-survey">No hay encuesta activa</p>
        )}
      </div>

      {/* Cambiar Encuesta */}
      <div className="admin-card">
        <h2>🔄 Cambiar Encuesta</h2>
        <div className="select-survey">
          <label htmlFor="survey-select">Selecciona una encuesta:</label>
          <select
            id="survey-select"
            value={selectedSurvey}
            onChange={(e) => setSelectedSurvey(e.target.value)}
            className="survey-select"
          >
            <option value="">-- Selecciona --</option>
            {templates.map((template) => (
              <option key={template.id} value={template.id}>
                {template.title} (ID: {template.id})
              </option>
            ))}
          </select>

          <button
            onClick={handleActivateSurvey}
            disabled={updating || !selectedSurvey}
            className="btn btn-primary"
          >
            {updating ? "Activando..." : "✅ Activar Encuesta"}
          </button>
        </div>
      </div>

      {/* Estadísticas */}
      {showStats && stats && (
        <div className="admin-card stats-card">
          <div className="card-header">
            <h2>📈 Estadísticas</h2>
            <button onClick={() => setShowStats(false)} className="btn-close">
              ✕
            </button>
          </div>

          <div className="stats-content">
            <div className="stat-item">
              <span className="stat-label">Total de respuestas:</span>
              <span className="stat-value">{stats.total}</span>
            </div>

            <h3>Desglose:</h3>
            <div className="breakdown">
              {Object.entries(stats.breakdown).map(([answer, count]) => (
                <div key={answer} className="breakdown-item">
                  <span className="answer-label">
                    {answer === "like" ? "👍 Sí" : "👎 No"}
                  </span>
                  <div className="bar-container">
                    <div
                      className="bar"
                      style={{ width: `${(count / stats.total) * 100}%` }}
                    ></div>
                    <span className="count">
                      {count} ({Math.round((count / stats.total) * 100)}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Lista de Encuestas Disponibles */}
      <div className="admin-card">
        <h2>📋 Encuestas Disponibles ({templates.length})</h2>
        <div className="templates-list">
          {templates.map((template) => (
            <div key={template.id} className="template-item">
              <div className="template-info">
                <span className="survey-badge">{template.id}</span>
                <span className="template-title">{template.title}</span>
              </div>
              {currentConfig?.surveyId === template.id && (
                <span className="active-label">✅ Activa</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Instrucciones */}
      <div className="admin-card info-card">
        <h2>ℹ️ Instrucciones</h2>
        <ol>
          <li>
            Selecciona la encuesta que quieres activar del menú desplegable
          </li>
          <li>Click en "Activar Encuesta"</li>
          <li>Las pantallas se actualizarán automáticamente en 30 segundos</li>
          <li>
            Puedes ver las estadísticas de la encuesta activa en tiempo real
          </li>
        </ol>
      </div>
    </div>
  );
};

export default AdminPanel;
