import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../estilos/global.css';
import ImageCard from '../componentes/ImageCard';


export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="brand">
        <div className="logo" aria-hidden>
            <img 
                src="data:image/png;base64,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" 
                alt="Link - Breath of the Wild" 
                className="logo-img" 
            />
        </div>

        Breath of the Wild
      </div>

      <button
        className="hambtn"
        aria-label="Abrir menú"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="hambox" />
      </button>

      <nav className={`menu-wrap ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
        <ul className="menu">
          <li><NavLink to="/" end>Inicio</NavLink></li>
          <li><NavLink to="/historia">Historia</NavLink></li>
          <li><NavLink to="/personajes">Personajes</NavLink></li>
          <li><NavLink to="/mundo">Mundo</NavLink></li>
          <li><NavLink to="/galeria">Galería</NavLink></li>
          <li><NavLink to="/cronologia">Cronología</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
