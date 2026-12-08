import './App.css';
import { BrowserRouter,Routes, Route } from "react-router-dom";
import Home from './pages/HOME';
import Login from './pages/login';
import Registro from './pages/registro';
import Usuario from './pages/usuario';
import Error from './pages/error';
import Personajes from "./pages/personajes";
import RutasPrivadas from './routes/RutasPrivadas';
import RutasPublicas from './routes/RutasPublicas';

const App = () => {

  return (
    <BrowserRouter>
      <Routes>

        <Route path = '/' element = {<RutasPrivadas><Home/></RutasPrivadas>}/>
        <Route path = '/login' element = {<RutasPublicas><Login/></RutasPublicas>}/>
        <Route path = '/registro' element = {<RutasPublicas><Registro/></RutasPublicas>}/>
        <Route path = '/usuario/:nombre' element = {<RutasPrivadas><Usuario/></RutasPrivadas>}/>
        <Route path="/personaje" element={<Personajes />} />
        <Route path="/personaje/:id" element={<Personajes />} />
        <Route path = '*' element = {<Error/>}/>

      </Routes>
      </BrowserRouter>
  );

};

export default App;