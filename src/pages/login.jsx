import { useState } from "react";
import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router-dom";
import Contexto from "../context/Contexto";
import { useContext } from "react";
import Swal from "sweetalert2";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLock,
  faRightToBracket,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";

const Login = ({ iniciarSesion }) => {
  const [verPassword, setVerPassword] = useState(false);
  const {
    register,
    handleSubmit,
  } = useForm();

  const { login } = useContext(Contexto);
  const navegacion = useNavigate();

  const onSubmit = (datos) => {

    login({ usuario: datos.correo });
    
    Swal.fire({
      icon:"succes",
      title:"Acceso Correcto!",
      text: "Estas siendo redirigido..."
    });
    navegacion("/", {replace:true});

    Swal.fire({
      title: "¡Bienvenido de nuevo!",
      text: `Acceso concedido para ${datos.correo}`,
      icon: "success",
      background: "#121216",
      color: "#f8fafc",
      confirmButtonColor: "#e11d48",
    }).then(() => {
      iniciarSesion?.({
        nombre: datos.correo.split("@")[0],
        correo: datos.correo,
      });
    });
  };

  return (
    <div className="bg-login-page d-flex align-items-center justify-content-center py-4">
      <div className="container d-flex justify-content-center">
        <div className="glass-card auth-card-login overflow-hidden w-100">
          <div className="row g-0">
            <div className="col-lg-6 p-4 p-md-5 d-flex flex-column justify-content-center align-items-center text-center">
              <div className="w-100">
                <h1 className="h2 fw-bold text-red mb-1">WELCOME BACK!</h1>
                <p className="text-secondary small">Ingresa tus datos para iniciar sesión</p>
                <hr className="border-secondary opacity-25 mb-4" />

                <form onSubmit={handleSubmit(onSubmit)} className="text-start">
                  <div className="input-group input-group-glass theme-red mb-3">
                    <span className="input-group-text">
                      <FontAwesomeIcon icon={faEnvelope} />
                    </span>
                    <div className="form-floating">
                      <input
                        {...register("correo")}
                        id="correo"
                        type="email"
                        className="form-control"
                        placeholder="ejemplo@gmail.com"
                        required
                      />
                      <label htmlFor="correo">Ingresa tu correo</label>
                    </div>
                  </div>

                  <div className="input-group input-group-glass theme-red mb-3">
                    <span className="input-group-text">
                      <FontAwesomeIcon icon={faLock} />
                    </span>
                    <div className="form-floating">
                      <input
                        {...register("password")}
                        id="password"
                        type={verPassword ? "text" : "password"}
                        className="form-control"
                        required
                      />
                      <label htmlFor="password">Ingresa tu contraseña</label>
                    </div>
                    <button
                      type="button"
                      onClick={() => setVerPassword(!verPassword)}
                      className="input-group-text btn-eye-toggle cursor-pointer"
                    >
                      <FontAwesomeIcon icon={verPassword ? faEyeSlash : faEye} />
                    </button>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4 small">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="recordarme" {...register("recordarme")} />
                      <label className="form-check-label text-secondary" htmlFor="recordarme">
                        Recordarme
                      </label>
                    </div>
                    <span className="text-red cursor-pointer">¿Olvidaste tu contraseña?</span>
                  </div>

                  <button type="submit" className="btn btn-red w-100 mb-3">
                    <FontAwesomeIcon icon={faRightToBracket} className="me-2" />
                    Iniciar Sesión
                  </button>
                </form>

                <p className="small text-secondary mb-0 mt-2">
                  ¿No tienes cuenta?{" "}
                  <NavLink to="/registro" className="text-red fw-bold text-decoration-underline">
                    Regístrate aquí
                  </NavLink>
                </p>
                <NavLink to="/" className="btn btn-outline-light btn-sm mt-3">
                  Volver al inicio
                </NavLink>
              </div>
            </div>

            <div className="col-lg-6 split-image-panel d-none d-lg-block">
              <img src={`${import.meta.env.BASE_URL}img/login.jpeg`} alt="Imagen de inicio de sesión" className="split-image-bg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;