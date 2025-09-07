import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import RegisterFace from "./components/RegistroFacial";
import HorarioEstudiante from "./pages/HorarioEstudiante";

// ✅ Importar las nuevas páginas
import TemaATratar from "./pages/TemaATratar";
import TemasTratados from "./pages/TemasTratados";
import Asistencia from "./pages/Asistencia";
import CerrarClase from "./pages/CerrarClase";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("usuarioId") // ✅ persistencia en refresh
  );

  return (
    <Router>
      <Routes>
        {/* Ruta de Login */}
        <Route
          path="/"
          element={<Login onLoginSuccess={() => setIsAuthenticated(true)} />}
        />

        {/* Ruta del Dashboard */}
        <Route
          path="/dashboard"
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />}
        />

        {/* Rutas protegidas de botones */}
        <Route
          path="/temas-a-tratar"
          element={isAuthenticated ? <TemaATratar /> : <Navigate to="/" />}
        />
        <Route
          path="/temas-tratados"
          element={isAuthenticated ? <TemasTratados /> : <Navigate to="/" />}
        />
        <Route
          path="/asistencia"
          element={isAuthenticated ? <Asistencia /> : <Navigate to="/" />}
        />
        <Route
          path="/cerrar-clase"
          element={isAuthenticated ? <CerrarClase /> : <Navigate to="/" />}
        />

        {/* Ruta del Registro Facial */}
        <Route path="/registro-facial" element={<RegisterFace />} />

        {/* Ruta pública del Panel Estudiantil */}
        <Route path="/horario-estudiante" element={<HorarioEstudiante />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
