import { useNavigate } from "react-router-dom";
import "../styles/TemasTratados.css";

export default function TemasTratados() {
  const navigate = useNavigate();

  const datos = [
    {
      fecha: "05-MAY-2025",
      descripcion: "INTRODUCCIÓN A LA MATERIA",
      materia: "UNIDAD 1: CONFIGURACIÓN Y ANÁLISIS DE PROBLEMAS DE INGENIERÍA\nTema 1: INTRODUCCIÓN A RESOLUCIÓN DE PROBLEMAS DE INGENIERÍA"
    },
    {
      fecha: "07-MAY-2025",
      descripcion: "¿qué es un problema?",
      materia: "UNIDAD 1: CONFIGURACIÓN Y ANÁLISIS DE PROBLEMAS DE INGENIERÍA\nTema 1: INTRODUCCIÓN A RESOLUCIÓN DE PROBLEMAS DE INGENIERÍA"
    },
    {
      fecha: "12-MAY-2025",
      descripcion: "¿NOCIÓN DE PROBLEMA.\n¿TIPOS DE PROBLEMAS.",
      materia: "UNIDAD 1: CONFIGURACIÓN Y ANÁLISIS DE PROBLEMAS DE INGENIERÍA\nTema 2: DESCRIPCIÓN DE PROBLEMAS EN INGENIERÍA"
    },
    {
      fecha: "14-MAY-2025",
      descripcion: "¿MODELOS Y FASES EN LA RESOLUCIÓN DE PROBLEMAS.\n¿ACCIONES ASOCIADAS A LA RESOLUCIÓN DE PROBLEMAS",
      materia: "UNIDAD 1: CONFIGURACIÓN Y ANÁLISIS DE PROBLEMAS DE INGENIERÍA\nTema 2: DESCRIPCIÓN DE PROBLEMAS EN INGENIERÍA"
    },
    {
      fecha: "19-MAY-2025",
      descripcion: "lección - taller",
      materia: "UNIDAD 1: CONFIGURACIÓN Y ANÁLISIS DE PROBLEMAS DE INGENIERÍA\nTema 2: DESCRIPCIÓN DE PROBLEMAS EN INGENIERÍA"
    },
    {
      fecha: "21-MAY-2025",
      descripcion: "¿ESTRATEGIAS GENERALES PARA RESOLVER PROBLEMAS.",
      materia: "UNIDAD 2: SOLUCIÓN METÓDICA Y CREATIVA DE PROBLEMAS DE INGENIERÍA\nTema 1: ESTRATEGIAS Y MÉTODOS PARA RESOLVER PROBLEMAS"
    },
    {
      fecha: "26-MAY-2025",
      descripcion: "¿ESTRATEGIAS GENERALES PARA RESOLVER PROBLEMAS.",
      materia: "UNIDAD 2: SOLUCIÓN METÓDICA Y CREATIVA DE PROBLEMAS DE INGENIERÍA\nTema 1: ESTRATEGIAS Y MÉTODOS PARA RESOLVER PROBLEMAS"
    }
  ];

  return (
    <div className="temas-tratados-container">
      <div className="temas-tratados-header">
        <div className="temas-icono">
          <img src="/icono-libro.png" alt="Icono libro" />
        </div>
        <div className="temas-info">
          <h2>Temas Tratados</h2>
          <h4>COMPUTACIÓN (R)</h4>
          <p>A-2025</p>
          <p><strong>Materia:</strong> Resolución de Problemas de Ingeniería</p>
          <p><strong>Paralelo:</strong> A &nbsp;&nbsp; <strong>Grupo:</strong> 1 - T</p>
          <p><strong>Horario:</strong> 07:00 - 09:00</p>
          <p><strong>Tipo:</strong> <a href="#">CLASES</a></p>
        </div>
        <div className="temas-volver">
          <button onClick={() => navigate("/dashboard")} className="btn-regresar">🔙 Regresar</button>
        </div>
      </div>

      <table className="tabla-temas">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Descripción de la Clase dictada</th>
            <th>Materia Tratada</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila, idx) => (
            <tr key={idx}>
              <td>{fila.fecha}</td>
              <td>{fila.descripcion}</td>
              <td>{fila.materia}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
