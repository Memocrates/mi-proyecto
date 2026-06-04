import './Contacto.css'
import { useState } from 'react'

function Contacto({nombre,msj,img}) {
    const [contador, setContador]= useState(0)

    function abrirMensaje() {
        setContador(contador + 1)
        console.log("Mensaje Abierto" +contador)

    }
    return (

        <div className='contenedor-contacto' onClick={abrirMensaje}>
            <img src={img} className='avatar'></img>

            <div>
                <h2>{nombre}</h2>
                <h3>{msj}</h3>
            </div>
            <p >El contador esta en {contador}</p>

         
        </div>
        

    )

}


export default Contacto