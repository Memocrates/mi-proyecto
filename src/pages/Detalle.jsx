import { useParams } from "react-router-dom"

function Detalle(){
    let { prod } = useParams()
    return (
        <h1 style={{fontSize:"50px"}}>Hola soy Detalle del producto {prod}</h1>
    )
}
export default Detalle