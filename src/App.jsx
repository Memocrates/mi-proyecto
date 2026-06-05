//import { useState } from 'react'

import './App.css'
//import Contacto from './Contacto.jsx'
import Contacto from './components/Contacto.jsx'
import Chat from './components/Chat.jsx'
import { useEffect, useState } from 'react'

function App() {
  //const [count, setCount] = useState(0)
  let [arreglo_mensajes, setArregloMensajes] = useState([]);
  useEffect(
    () => {
      fetch("http://localhost:3000/contacto") //a donde lo busca
        .then(respuesta => respuesta.json()) // como esa formateado
        .then(datos =>                //que hago con los datos
          //arreglo_mensajes= datos
          setArregloMensajes(datos)
        )
        .catch(e => console.log(e)) //que hago si tengo un error
    }, []
  )
  //const arreglo_mensajes = [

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
      
      {
        arreglo_mensajes.map((elemento, indice) => <Contacto key={indice} {...elemento}></Contacto>)
      }

      <h1>Chat</h1>

      <Chat />

    </>
  )
}

export default App
