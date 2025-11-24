import { Routes, Route } from 'react-router-dom';
import NavBar from './componentes/NavBar';
import Historia from './paginas/Historia';
import Personajes from './paginas/Personajes';
import Mundo from './paginas/Mundo';
import Galeria from './paginas/Galeria';
import Cronologia from './paginas/Cronologia';
import Inicio from './paginas/Inicio';

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/historia" element={<Historia />} />
        <Route path="/personajes" element={<Personajes />} />
        <Route path="/mundo" element={<Mundo />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/cronologia" element={<Cronologia />} />
      </Routes>
    </>
  );
}

export default App;
