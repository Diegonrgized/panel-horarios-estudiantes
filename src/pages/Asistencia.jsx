import { useState } from "react";
import "../styles/Asistencia.css";
import { useNavigate } from "react-router-dom";

export default function Asistencia() {
  const navigate = useNavigate();
  const [asistencia, setAsistencia] = useState([
    {
      nombre: "ALVARADO BULGARIN, RONALD ESTEBAN",
      matricula: "1",
      porcentaje: "100.0 %",
      bloques: [true, true]
    },
    {
      nombre: "ARANA SANCHEZ, MELANY NAELY",
      matricula: "2",
      porcentaje: "33.0 %",
      bloques: [true, false]
    }
    // ... otros estudiantes
  ]);

  const handleCheck = (index, bloque) => {
    const updated = [...asistencia];
    updated[index].bloques[bloque] = !updated[index].bloques[bloque];
    setAsistencia(updated);
  };

  const handleGuardar = () => {
    console.log("Asistencia guardada:", asistencia);
    // Aquí se conectaría con el backend cuando esté definido
  };

  return (
    <div className="asistencia-wrapper">
      {/* ENCABEZADO DE ASISTENCIA */}
      <div className="asistencia-header">
        <div className="header-left">
          <img src="/icon-asistencia.png" alt="icono" className="icono-asistencia" />
        </div>
        <div className="header-info">
          <h2 style={{ color: "#4d0f0f" }}>Tomar Asistencia</h2>
          <h4>COMPUTACIÓN (R)</h4>
          <p>A-2025</p>
          <p><strong>Materia:</strong> Resolución de Problemas de Ingeniería</p>
          <p><strong>Paralelo:</strong> A &nbsp;&nbsp; <strong>Grupo:</strong> 1 - T</p>
          <p><strong>Horario:</strong> 07:00 - 09:00</p>
          <p><strong>Tipo:</strong> <a href="#">CLASES</a></p>
        </div>
        <div className="header-return">
          <button className="btn-regresar" onClick={() => navigate("/dashboard")}>🔙 Regresar</button>
        </div>
      </div>

      {/* TABLA DE ASISTENCIA */}
      <table className="tabla-asistencia">
        <thead>
          <tr>
            <th>#</th>
            <th>Estudiante</th>
            <th>N° Matrícula</th>
            <th>% de Asistencia</th>
            <th>07:00 - 08:00</th>
            <th>08:00 - 09:00</th>
          </tr>
        </thead>
        <tbody>
          {asistencia.map((est, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{est.nombre}</td>
              <td>{est.matricula}</td>
              <td>{est.porcentaje}</td>
              <td onClick={() => handleCheck(index, 0)} className="asistencia-celda">
                {est.bloques[0] ? (
                  <span className="check-icon">✔️</span>
                ) : (
                  <span className="f-icon">F</span>
                )}
              </td>
              <td onClick={() => handleCheck(index, 1)} className="asistencia-celda">
                {est.bloques[1] ? (
                  <span className="check-icon">✔️</span>
                ) : (
                  <span className="f-icon">F</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* BOTÓN GUARDAR */}
      <div className="guardar-asistencia">
        <button className="btn-guardar" onClick={handleGuardar}>Guardar Asistencia</button>
      </div>
    </div>
  );
}
