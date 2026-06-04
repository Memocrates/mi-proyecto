//import { useState } from 'react'

import './App.css'
//import Contacto from './Contacto.jsx'
import Contacto from './components/Contacto.jsx'
import Chat from './components/Chat.jsx'

function App() {
  //const [count, setCount] = useState(0)

 // const arreglo_mensajes = [

  //  // {
  //    // nombre: "Nùmero desconocido",
  //     msj: "hola ",
  //     img: " ./alguien.jpg"
  //   },

  //   {
  //     nombre: "Advincula real",
  //     msj: "no quiero mas keke",
  //     img: "./cuello.jpg"
  //   }

  // ]
  // let m = {
  //   nombre: "Advincula kekoso",
  //   msj: "quiero mas keke",
  //   img: "./keke.jpg"
  // }

  return (
    <>
      <h1>el wasap</h1>
      <Contacto {...m}></Contacto>
      {
        arreglo_mensajes.map((elemento, indice) => <Contacto key={indice} {...elemento}></Contacto>)
      }

      <h1>Chat</h1>

      <Chat />

    </>
  )
}

export default App
