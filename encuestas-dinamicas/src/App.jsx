// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import DynamicSurvey from "./components/Survey/DynamicSurvey";
import AdminPanel from "./components/Admin/AdminPanel";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Ruta principal - Encuesta para las pantallas */}
        <Route path="/" element={<DynamicSurvey />} />

        {/* Ruta admin - Panel de administración */}
        <Route path="/admin" element={<AdminPanel />} />

        {/* Ruta 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

// Componente 404
function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Página no encontrada</p>
      <div className="links">
        <Link to="/" className="link-button">
          Ir a Encuesta
        </Link>
        <Link to="/admin" className="link-button">
          Ir a Admin
        </Link>
      </div>
    </div>
  );
}

export default App;
