import { Navigate } from "react-router-dom";
import Contexto from '../context/Contexto';
import { useContext } from 'react';

const RutasPrivadas = ({children}) => {
  const { logged } = useContext(Contexto);
  return (logged ? children : <Navigate to="/login" replace />);
}

export default RutasPrivadas;
