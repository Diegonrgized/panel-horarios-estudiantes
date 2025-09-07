import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "../styles/HorarioEstudiante.css";

const API_BASE_URL = "http://127.0.0.1:8000/api";

export default function HorarioEstudiante() {
  const [clases, setClases] = useState([]);
  const [horaActual, setHoraActual] = useState("");
  const [fechaActual, setFechaActual] = useState("");
  const clasesPrevias = useRef([]);

  useEffect(() => {
    cargarClases();
    actualizarHora();
    actualizarFecha();

    // 🔹 Auto-refresh cada 5 segundos
    const intervalo = setInterval(() => {
      actualizarHora();
      cargarClases();
    }, 5000);

    return () => clearInterval(intervalo);
  }, []);

  const actualizarHora = () => {
    const ahora = new Date();
    const hora = ahora.toLocaleTimeString("es-EC", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setHoraActual(hora);
  };

  const actualizarFecha = () => {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString("es-EC", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    setFechaActual(fecha.charAt(0).toUpperCase() + fecha.slice(1));
  };

  const cargarClases = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/clases`);

      const nuevasClases = response.data.map((clase) => ({
        ...clase,
        hora_inicio_fmt: clase.hora_inicio
          ? clase.hora_inicio.substring(0, 5)
          : "",
        hora_fin_fmt: clase.hora_fin ? clase.hora_fin.substring(0, 5) : "",
      }));

      const actualizadas = nuevasClases.map((clase) => {
        const anterior = clasesPrevias.current.find((c) => c.id === clase.id);
        return {
          ...clase,
          nuevo: !anterior,
          cambioEstado: anterior && anterior.estado !== clase.estado,
        };
      });

      setClases(actualizadas);
      clasesPrevias.current = nuevasClases;
    } catch (error) {
      console.error("Error al cargar clases:", error);
    }
  };

  const getEstadoClass = (estado) => {
    switch (estado) {
      case "EN_CLASE":
        return "estado-en-clase";
      case "POR INICIAR":
        return "estado-por-iniciar";
      case "FINALIZADA":
        return "estado-finalizada";
      case "AUSENTE":
        return "estado-ausente";
      case "NO_LLEGO":
        return "estado-no-llego";
      default:
        return "estado-pendiente";
    }
  };

  return (
    <div
      className="horario-container"
      style={{
        backgroundColor: "#330015",
        minHeight: "100vh",
      }}
    >
      <div className="contenido-panel">
        <header className="encabezado-panel-estudiantes">
          <div className="encabezado-panel-contenido">
            <img
              src="/logo_panel_estudiantes.png"
              alt="Logo UCSG"
              className="logo-panel-estudiantes"
            />
          </div>
          <div className="fecha-actual" style={{ fontWeight: "bold" }}>
            {fechaActual}
          </div>
          <div className="hora-actual">{horaActual}</div>
        </header>

        <div
          className="tabla-container"
          style={{ maxWidth: "1400px", width: "98%" }}
        >
          {clases.length === 0 ? (
            <p className="sin-clases">No hay clases programadas para hoy.</p>
          ) : (
            <motion.table
              className="tabla-horario"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <thead>
                <tr>
                  <th>Profesor</th>
                  <th>Materia</th>
                  <th>Carrera</th>
                  <th>Hora</th>
                  <th>Aula</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {clases.map((clase) => (
                  <motion.tr
                    key={clase.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 0.3,
                      repeat: clase.nuevo || clase.cambioEstado ? 4 : 0,
                      repeatType: "reverse",
                    }}
                    className={clase.nuevo ? "fila-nueva" : ""}
                  >
                    <td>{clase.usuario?.name || "Sin asignar"}</td>
                    <td>{clase.materia}</td>
                    <td>{clase.carrera}</td>
                    {/* 🔹 Mostramos intervalo en una sola columna */}
                    <td>
                      {clase.hora_inicio_fmt} - {clase.hora_fin_fmt}
                    </td>
                    <td>{clase.aula}</td>
                    <td>
                      <span className={`estado ${getEstadoClass(clase.estado)}`}>
                        {clase.estado}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </motion.table>
          )}
        </div>
      </div>
    </div>
  );
}
