import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/TemaATratar.css";

export default function TemaATratar() {
  const navigate = useNavigate();
  const [descripcion, setDescripcion] = useState("");

  const [unidades, setUnidades] = useState([
    {
      titulo: "UNIDAD 1: CONFIGURACIÓN Y ANÁLISIS DE PROBLEMAS DE INGENIERÍA",
      temas: [
        {
          tema: "INTRODUCCIÓN A RESOLUCIÓN DE PROBLEMAS DE INGENIERÍA",
          contenido: ["CONCEPTOS", "HABILIDADES QUE DEBE TENER TODO INGENIERO"],
          checked: false
        },
        {
          tema: "DESCRIPCIÓN DE PROBLEMAS EN INGENIERÍA",
          contenido: [
            "NOCIÓN DE PROBLEMA",
            "TIPOS DE PROBLEMAS",
            "MODELOS Y FASES EN LA RESOLUCIÓN DE PROBLEMAS",
            "ACCIONES ASOCIADAS A LA RESOLUCIÓN DE PROBLEMAS"
          ],
          checked: false
        }
      ]
    },
    {
      titulo: "UNIDAD 2: SOLUCIÓN METÓDICA Y CREATIVA DE PROBLEMAS DE INGENIERÍA",
      temas: [
        {
          tema: "ESTRATEGIAS Y MÉTODOS PARA RESOLVER PROBLEMAS",
          contenido: [
            "ESTRATEGIAS GENERALES PARA RESOLVER PROBLEMAS",
            "INDUCCIÓN - DEDUCCIÓN",
            "ANÁLISIS - SÍNTESIS - RESUMEN",
            "ANALOGÍAS",
            "MEDICIÓN",
            "SIMULACIÓN"
          ],
          checked: false
        }
      ]
    },
    {
      titulo: "UNIDAD 3: IMPLEMENTACIÓN Y EVALUACIÓN TÉCNICA DE LA SOLUCIÓN A UN PROBLEMA EN INGENIERÍA",
      temas: [
        {
          tema: "IMPLEMENTACIÓN Y EVALUACIÓN DE SOLUCIONES",
          contenido: [
            "ALTERNATIVAS DE IMPLEMENTACIÓN PARA SOLUCIONES EN INGENIERÍA",
            "EVALUACIÓN DE SOLUCIONES",
            "INFORMES DE RESULTADOS"
          ],
          checked: false
        }
      ]
    }
  ]);

  const toggleCheck = (unidadIdx, temaIdx) => {
    const updated = [...unidades];
    updated[unidadIdx].temas[temaIdx].checked = !updated[unidadIdx].temas[temaIdx].checked;
    setUnidades(updated);
  };

  const handleGuardar = () => {
    console.log("Unidades seleccionadas:", unidades);
    console.log("Descripción de la clase:", descripcion);
  };

  return (
    <div className="tema-tratar-container">
      {/* ENCABEZADO CON ICONO Y BOTÓN REGRESAR */}
      <div className="tema-header">
        <div className="tema-icono">
          <img src="/icono-libro.png" alt="Ícono libro" />
        </div>
        <div className="tema-info">
          <h2 className="titulo-tema">Tema a Tratar</h2>
          <h4>COMPUTACIÓN (R)</h4>
          <p>A-2025</p>
          <p><strong>Materia:</strong> Resolución de Problemas de Ingeniería</p>
          <p><strong>Paralelo:</strong> A &nbsp;&nbsp; <strong>Grupo:</strong> 1 - T</p>
          <p><strong>Horario:</strong> 07:00 - 09:00</p>
          <p><strong>Tipo:</strong> <a href="#">CLASES</a></p>
        </div>
        <div className="tema-regresar">
          <button className="btn-regresar" onClick={() => navigate("/dashboard")}>🔙 Regresar</button>
        </div>
      </div>

      {/* BLOQUE DE EXPLICACIÓN Y BARRA */}
      <div className="bloque-info-extra">
        <p className="leyenda-abreviaturas">
          <strong>D-AP:</strong> Actividades de Aprendizaje Asistidas por el Profesor;{" "}
          <strong>D-AC:</strong> Actividades de Aprendizaje Colaborativo;{" "}
          <strong>PAE:</strong> Componente de Prácticas de Aplicación y Experimentación;{" "}
          <strong>AU:</strong> Componente de Aprendizaje Autónomo
        </p>
        <div className="barra-temas-unidad">
          Estructura Detallada por Temas en cada Unidad
        </div>
      </div>

      {/* UNIDADES - TIPO TABLA */}
      {unidades.map((unidad, uIdx) => (
        <div key={uIdx} className="bloque-unidad">
          <div className="unidad-titulo-tabla">{unidad.titulo}</div>

          <table className="tabla-unidad">
            <thead>
              <tr>
                <th>TEMAS</th>
                <th>CONTENIDO</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {unidad.temas.map((t, tIdx) => (
                <tr key={tIdx}>
                  <td className="col-tema">{t.tema}</td>
                  <td className="col-contenido">
                    <ul>
                      {t.contenido.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="col-check">
                    <input
                      type="checkbox"
                      checked={t.checked}
                      onChange={() => toggleCheck(uIdx, tIdx)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {/* BLOQUE CONTENEDOR DE HORARIOS */}
      <div className="bloque-horas-contenedor">
        <div className="bloque-horas">
          <div className="bloque-hora">
            <p>HORA DE 07:00 A 08:00</p>
            <label><input type="checkbox" /> CONTACTO CON EL DOCENTE</label>
            <label><input type="checkbox" /> PRÁCTICO / EXPERIMENTAL</label>
          </div>
          <div className="bloque-hora">
            <p>HORA DE 08:00 A 09:00</p>
            <label><input type="checkbox" /> CONTACTO CON EL DOCENTE</label>
            <label><input type="checkbox" /> PRÁCTICO / EXPERIMENTAL</label>
          </div>
        </div>
      </div>

      {/* TEXTO DE AYUDA */}
      <div className="texto-ayuda-final">
        Para el componente D-AP y su teoría, se recomienda que la asignatura desarrolle en horas de carácter práctico (TALLER, SEMINARIO, EJERCICIO, LABORATORIO, TUTORÍA)
      </div>

      {/* DESCRIPCIÓN FINAL */}
      <div className="descripcion-final">
        <div className="titulo-descripcion">DESCRIPCIÓN DE LA CLASE</div>
        <textarea
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          rows="4"
        />
      </div>

      {/* BOTONES */}
      <div className="acciones-finales">
        <button className="cancelar">Cancelar</button>
        <button className="guardar" onClick={handleGuardar}>Confirmar</button>
      </div>
    </div>
  );
}
