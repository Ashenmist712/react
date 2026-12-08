import Swal from "sweetalert2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket, faUserCheck } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";
import  Contexto from "../context/Contexto";
import { useContext } from "react";


const HOME = () => {

  const { usuario, cerrarSesion } = useContext(Contexto);
  const logout = () => {
    Swal.fire({
      icon: "success",
      title: "Cerrando Sesion",
      texte: "Estas siendo redirigido"
    })
  }
  const confirmarSalida = () => {
    Swal.fire({
      title: "¿Cerrar sesión?",
      text: "Regresarás a la pantalla de inicio de sesión.",
      icon: "question",
      showCancelButton: true,
      background: "#121216",
      color: "#f8fafc",
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#334155",
      confirmButtonText: "Sí, salir",
      cancelButtonText: "Cancelar",
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        cerrarSesion?.();
      }
    });
  };

  return (
    <div className="bg-home-page d-flex align-items-center justify-content-center py-4">
      <div className="container d-flex justify-content-center">
        <div className="glass-card welcome-card p-5 text-center w-100">
          <div className="mb-3 text-red fs-1">
            <FontAwesomeIcon icon={faUserCheck} />
          </div>

          <h1 className="display-6 fw-bold text-white mb-2">
            Bienvenido {usuario?.usuario || "Usuario"}
          </h1>

          <p className="text-secondary mb-4">
            Has iniciado sesión correctamente.
          </p>

          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <NavLink to="/login" className="btn btn-red px-4">
              Iniciar sesión
            </NavLink>
            <NavLink to="/registro" className="btn btn-blue px-4">
              Crear cuenta
            </NavLink>
            <button onClick={confirmarSalida} className="btn btn-red px-4">
              <FontAwesomeIcon icon={faRightFromBracket} className="me-2" />
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HOME;