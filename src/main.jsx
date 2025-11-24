import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Inicio from './paginas/Inicio';
import Historia from './paginas/Historia';
import Personajes from './paginas/Personajes';
import Mundo from './paginas/Mundo';
import Galeria from './paginas/Galeria';
import Cronologia from './paginas/Cronologia';
import Error from './paginas/Error';
import './index.css';
import './estilos/global.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <Error />,
    children: [
      { index: true, element: <Inicio /> },
      { path: 'historia', element: <Historia /> },
      { path: 'personajes', element: <Personajes /> },
      { path: 'mundo', element: <Mundo /> },
      { path: 'galeria', element: <Galeria /> },
      { path: 'cronologia', element: <Cronologia /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
