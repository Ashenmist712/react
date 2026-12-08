import Contexto from "../context/Contexto";
import { useContext } from "react";
import { Navigate } from "react-router-dom";

const RutasPublicas = ({ children }) => {
  const { logged } = useContext(Contexto);
  return (!logged ? children : <Navigate to="/" replace />);
}

export default RutasPublicas;
