import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CerrarClase.css";

export default function CerrarClase() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const redirigirADashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="cerrar-clase-wrapper">
      <button className="btn-cerrar" onClick={() => setShowModal(true)}>
        Cerrar Clase
      </button>

      {showModal && (
        <div className="modal-fondo">
          <div className="modal-contenido">
            <p className="modal-texto">Confirma que desea Cerrar el curso de la materia:</p>
            <p className="modal-materia">
              <strong>RESOLUCIÓN DE PROBLEMAS DE INGENIERÍA (GRUPO 1-T)</strong>
            </p>
            <div className="modal-botones">
              <button className="btn-confirmar" onClick={redirigirADashboard}>
                Confirmar
              </button>
              <button className="btn-cancelar" onClick={redirigirADashboard}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
