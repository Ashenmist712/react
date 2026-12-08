import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

const Personajes = () => {
  const { id = "1" } = useParams();
  const [personaje, setPersonaje] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);

    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setPersonaje(datos);
        setCargando(false);
      })
      .catch((error) => {
        console.log(error);
        setCargando(false);
      });
  }, [id]);

  return (
    <main className="bg-home-page character-page">
      <section className="glass-card character-search-card">
        <header className="character-page-heading text-center">
          <p className="text-red text-uppercase fw-bold mb-2">Rick and Morty</p>
          <h1 className="display-5 fw-bold text-white mb-0">Personajes</h1>
        </header>

        <div className="character-page-content">
          {cargando && <p className="text-center text-secondary">Cargando personaje...</p>}

          {personaje && (
            <article className="character-result-card">
              <img
                src={personaje.image}
                className="character-result-image"
                alt={personaje.name}
              />

              <div className="character-result-details">
                <p className="text-red text-uppercase fw-bold mb-2">
                  Personaje #{personaje.id}
                </p>
                <h2 className="display-6 fw-bold text-white mb-4">{personaje.name}</h2>
                <p className="text-secondary">
                  Estado: <span className="text-white">{personaje.status}</span>
                </p>
                <p className="text-secondary">
                  Especie: <span className="text-white">{personaje.species}</span>
                </p>
                <p className="text-secondary">
                  Género: <span className="text-white">{personaje.gender}</span>
                </p>
                <p className="text-secondary mb-0">
                  Origen: <span className="text-white">{personaje.origin.name}</span>
                </p>
              </div>
            </article>
          )}

          <NavLink to="/" className="btn btn-outline-danger align-self-center mt-3">
            Regresar
          </NavLink>
        </div>
      </section>
    </main>
  );
};

export default Personajes;