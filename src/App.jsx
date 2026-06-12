import { BrowserRouter, Routes, Route } from "react-router-dom"

import Inicio from './pages/inicio'

import Contacto from'./pages/Contacto'

import Error from './pages/Error'

import Detalle from './pages/Detalle'

import Menu from "./components/Menu"
function App() {

  return (
    <BrowserRouter>
    <Menu></Menu>

      <Routes>
         <Route path="/" element={<Inicio arreglo_mensajes={"arreglo_mensajes"} setArregloMensajes />} />
         <Route path="/Contacto" element={<Contacto />} />
         <Route path="/producto/:prod" element={<Detalle />} />
         <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  )

}
export default App 