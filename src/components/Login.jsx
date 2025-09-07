import React, { useState, useRef, useEffect } from "react";
import Webcam from "react-webcam";
import * as faceapi from "face-api.js";
import axios from "axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const API_BASE_URL = "http://127.0.0.1:8000/api";

export default function Login({ onLoginSuccess }) {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [faceMode, setFaceMode] = useState(false);
  const webcamRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const cargarModelos = async () => {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri("/models/tiny_face_detector");
        await faceapi.nets.faceLandmark68Net.loadFromUri("/models/face_landmark_68");
        await faceapi.nets.faceRecognitionNet.loadFromUri("/models/face_recognition");
        console.log("✅ Modelos cargados correctamente");
      } catch (error) {
        console.error("❌ Error cargando modelos:", error);
        Swal.fire({
          icon: "error",
          title: "Error al cargar modelos",
          text: "No se pudo cargar face-api.js",
        });
      }
    };
    cargarModelos();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, {
        email: usuario, // la API sigue esperando "email" aunque sea solo usuario
        password: contrasena,
      });

      const user = response.data;
      localStorage.setItem("usuarioId", user.user_id);
      localStorage.setItem("nombreUsuario", user.name);

      await actualizarClaseEnCurso(user.user_id, user.name);
      onLoginSuccess();
      navigate("/dashboard");
    } catch (error) {
      console.error("❌ Error al iniciar sesión:", error);
      Swal.fire({
        icon: "error",
        title: "Credenciales inválidas",
        text: "Verifica tu usuario y contraseña",
      });
    }
  };

  // 🔹 Convierte "HH:MM:SS" a Date de hoy
  const parseHora = (horaStr) => {
    const [h, m, s] = horaStr.split(":").map(Number);
    const d = new Date();
    d.setHours(h, m, s || 0, 0);
    return d;
  };

  const actualizarClaseEnCurso = async (userId, nombreUsuario) => {
    try {
      const resp = await axios.get(`${API_BASE_URL}/clases`);
      const clases = resp.data;
      const ahora = new Date();

      console.log("🕐 Hora actual del navegador:", ahora.toLocaleString("es-EC"));

      const claseVigente = clases.find((c) => {
        if (String(c.user_id) !== String(userId)) return false;

        const inicioHoy = parseHora(c.hora_inicio);
        const finHoy = parseHora(c.hora_fin);
        const dentroHorario = ahora >= inicioHoy && ahora <= finHoy;

        console.log(
          `Clase ID ${c.id} | Estado: ${c.estado} | Inicio: ${c.hora_inicio} | Fin: ${c.hora_fin} | ¿Dentro?: ${dentroHorario}`
        );

        return dentroHorario;
      });

      if (claseVigente) {
        if (claseVigente.estado === "PENDIENTE") {
          // Primera vez → actualizar a EN_CLASE
          await axios.put(`${API_BASE_URL}/clases/${claseVigente.id}/estado`, {
            estado: "EN_CLASE",
          });

          Swal.fire({
            icon: "success",
            title: `Clase actualizada a EN CLASE`,
            text: `Bienvenido ${nombreUsuario}`,
            timer: 2000,
            showConfirmButton: false,
          });
        } else if (claseVigente.estado === "EN_CLASE") {
          // Ya estaba en EN_CLASE → no reescribe, solo confirma
          Swal.fire({
            icon: "info",
            title: `Bienvenido de nuevo`,
            text: `${nombreUsuario}, su clase sigue en curso.`,
            timer: 2000,
            showConfirmButton: false,
          });
        }
      } else {
        Swal.fire({
          icon: "info",
          title: `Autenticado correctamente`,
          text: `Hola ${nombreUsuario}, no tiene clase vigente.`,
          timer: 2500,
          showConfirmButton: false,
        });
      }

      localStorage.setItem("usuarioId", userId);
      localStorage.setItem("nombreUsuario", nombreUsuario);
    } catch (error) {
      console.error("❌ Error al actualizar clase:", error);
      Swal.fire({
        icon: "warning",
        title: "Clase no actualizada",
        text: "Ingreso correcto, pero no se pudo actualizar el estado de clase.",
      });
    }
  };

  const iniciarReconocimiento = async () => {
    setFaceMode(true);

    Swal.fire({
      title: "Reconocimiento Facial",
      text: "Iniciando cámara y modelos...",
      icon: "info",
      timer: 1500,
      showConfirmButton: false,
    });

    try {
      const usuarios = await axios.get(`${API_BASE_URL}/usuarios`);
      const labeledDescriptors = await Promise.all(
        usuarios.data
          .filter((u) => u.face_encoding)
          .map(async (u) => {
            const encoding = JSON.parse(u.face_encoding);
            return new faceapi.LabeledFaceDescriptors(
              u.name,
              [new Float32Array(encoding)]
            );
          })
      );

      const faceMatcher = new faceapi.FaceMatcher(labeledDescriptors, 0.6);

      const interval = setInterval(async () => {
        if (!webcamRef.current) return;
        const video = webcamRef.current.video;
        if (!video || video.readyState !== 4) return;

        const detections = await faceapi
          .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
          .withFaceLandmarks()
          .withFaceDescriptors();

        if (detections.length > 0) {
          const bestMatch = faceMatcher.findBestMatch(detections[0].descriptor);

          if (bestMatch.label !== "unknown") {
            clearInterval(interval);
            console.log(`✅ Usuario reconocido: ${bestMatch.label}`);

            const usuario = usuarios.data.find((u) => u.name === bestMatch.label);
            if (usuario) {
              await actualizarClaseEnCurso(usuario.id, usuario.name);
              onLoginSuccess();
              navigate("/dashboard");
            } else {
              Swal.fire({
                icon: "success",
                title: "Rostro reconocido",
                text: `${bestMatch.label}`,
                timer: 2000,
                showConfirmButton: false,
              });
              onLoginSuccess();
              navigate("/dashboard");
            }
          }
        }
      }, 3000);
    } catch (error) {
      console.error("❌ Error en reconocimiento facial:", error);
      Swal.fire({
        icon: "error",
        title: "Error en reconocimiento",
        text: "Ocurrió un problema al intentar identificar el rostro",
      });
    }
  };

  return (
    <div className="login-background">
      <div className="login-container">
        <div className="login-box">
          <img src="/logo_ucsg.png" alt="Logo CAD" className="logo" />
          {!faceMode ? (
            <>
              <form onSubmit={handleLogin}>
                <input
                  type="text"
                  placeholder="Usuario"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Contraseña"
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
                />
                <button type="submit" className="btn-login">
                  Ingresar
                </button>
              </form>
              <button className="btn-facial" onClick={iniciarReconocimiento}>
                Ingresar con Reconocimiento Facial
              </button>
            </>
          ) : (
            <div className="facial-box">
              <Webcam ref={webcamRef} className="webcam" />
              <p>Escaneando rostro...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
