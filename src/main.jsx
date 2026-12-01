// src/main.jsx (resumen con la adición del Footer)
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './estilos.css'

import Primera from './Pagina1.jsx'
import Segunda from './Pagina2.jsx'
import Tercera from './Pagina3.jsx'
import Cuarta from './Pagina4.jsx'
import Quinta from './Pagina5.jsx'

import Navegador from './componentes/Navegador.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <header className="bg-danger text-white text-center py-3">
        <h1>Sitio Web Navideño</h1>
      </header>


      <Navegador />

      
      <main className="min-vh-100">
        <Routes>
          <Route path="/" element={<Primera />} />
          <Route path="/Segunda" element={<Segunda />} />
          <Route path="/Tercera" element={<Tercera />} />
          <Route path="/Cuarta" element={<Cuarta />} />
          <Route path="/Quinta" element={<Quinta />} />
        </Routes>
      </main>

      <footer className="bg-dark text-white text-center py-3 mt-4">
        <p className="mb-0">Desarrollado por: Kevin Brandon Estrada Silvestre</p>
      </footer>
    </BrowserRouter>
  </StrictMode>,
)