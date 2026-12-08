import { Link } from "react-router-dom";
import "./error.css";

const Error = () => (
  <main className="not-found-page">
    <div className="not-found-snow" aria-hidden="true" />
    <div className="not-found-tree not-found-tree-left" aria-hidden="true" />
    <div className="not-found-tree not-found-tree-right" aria-hidden="true" />

    <section className="not-found-copy">
      <h1>
        ¡Vaya!
        <br />
        No encontramos esta página.
      </h1>
      <Link to="/" className="not-found-home-link">
        Regresar al inicio.
      </Link>
    </section>

    <div className="not-found-ground" aria-hidden="true">
      <span className="not-found-number">404</span>
      <div className="not-found-mound" />
    </div>
  </main>
);

export default Error;
