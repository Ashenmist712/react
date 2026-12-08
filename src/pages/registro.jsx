import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faCalendarDays,faEnvelope,faEye,faLock,faPaperPlane,faSignature,faUser,faUsers,} from "@fortawesome/free-solid-svg-icons";

const Registro = () => {
  return (
    <div className="bg-registro-page d-flex align-items-center justify-content-center py-4">
      <div className="container d-flex justify-content-center">
        <div className="glass-card auth-card-registro overflow-hidden w-100">
          <div className="row g-0">
            <div className="col-lg-5 split-image-panel d-none d-lg-block">
              <img src={`${import.meta.env.BASE_URL}img/registro.jpeg`} alt="Imagen de registro" className="split-image-bg" />
            </div>

            <div className="col-lg-7 p-4 p-md-5 d-flex flex-column justify-content-center align-items-center text-center">
              <div className="w-100">
                <h1 className="h2 fw-bold text-blue mb-1">Formulario de Registro</h1>
                <p className="text-secondary small">Completa todos los campos obligatorios</p>
                <hr className="border-secondary opacity-25 mb-3" />

                <form className="text-start">
                  <div className="input-group input-group-glass theme-blue mb-3">
                    <span className="input-group-text">
                      <FontAwesomeIcon icon={faUser} />
                    </span>
                    <div className="form-floating">
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        className="form-control"
                        placeholder="Nombre"
                        required
                      />
                      <label htmlFor="nombre">Ingresa un nombre</label>
                    </div>
                  </div>

                  <div className="row g-2">
                    <div className="col-md-6">
                      <div className="input-group input-group-glass theme-blue mb-3">
                        <span className="input-group-text">
                          <FontAwesomeIcon icon={faSignature} />
                        </span>
                        <div className="form-floating">
                          <input
                            id="apellido_paterno"
                            name="apellido_paterno"
                            type="text"
                            className="form-control"
                            placeholder="Apellido paterno"
                            required
                          />
                          <label htmlFor="apellido_paterno">Apellido paterno</label>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="input-group input-group-glass theme-blue mb-3">
                        <span className="input-group-text">
                          <FontAwesomeIcon icon={faUsers} />
                        </span>
                        <div className="form-floating">
                          <input
                            id="apellido_materno"
                            name="apellido_materno"
                            type="text"
                            className="form-control"
                            placeholder="Apellido materno"
                            required
                          />
                          <label htmlFor="apellido_materno">Apellido materno</label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="input-group input-group-glass theme-blue mb-3">
                    <span className="input-group-text">
                      <FontAwesomeIcon icon={faEnvelope} />
                    </span>
                    <div className="form-floating">
                      <input
                        id="correo"
                        name="correo"
                        type="email"
                        className="form-control"
                        placeholder="ejemplo@gmail.com"
                        required
                      />
                      <label htmlFor="correo">Ingresa tu correo</label>
                    </div>
                  </div>

                  <div className="input-group input-group-glass theme-blue mb-3">
                    <span className="input-group-text">
                      <FontAwesomeIcon icon={faLock} />
                    </span>
                    <div className="form-floating">
                      <input
                        id="password"
                        name="password"
                        type="password"
                        className="form-control"
                        placeholder="********"
                        required
                      />
                      <label htmlFor="password">Contraseña</label>
                    </div>
                    <span className="input-group-text" aria-hidden="true">
                      <FontAwesomeIcon icon={faEye} />
                    </span>
                  </div>

                  <div className="input-group input-group-glass theme-blue mb-4">
                    <span className="input-group-text">
                      <FontAwesomeIcon icon={faCalendarDays} />
                    </span>
                    <div className="form-floating">
                      <input
                        id="fecha_nacimiento"
                        name="fecha_nacimiento"
                        type="date"
                        className="form-control"
                        placeholder=" "
                        required
                      />
                      <label htmlFor="fecha_nacimiento">Fecha de nacimiento</label>
                    </div>
                  </div>

                  <button type="button" className="btn btn-blue w-100 mb-3">
                    <FontAwesomeIcon icon={faPaperPlane} className="me-2" />
                    Registrarme
                  </button>
                </form>

                <p className="small text-secondary mb-0">
                  ¿Ya tienes cuenta?{" "}
                  <NavLink to="/login" className="text-blue fw-bold text-decoration-underline">
                    Inicia sesión aquí
                  </NavLink>
                </p>
                <NavLink to="/" className="btn btn-outline-light btn-sm mt-3">
                  Volver al inicio
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registro;