import { Link } from "react-router-dom"

function Menu(){
    return(
        <nav>
            <Link to='/'>Inicio</Link>
            <Link to='/Contacto'>Contacto</Link>

        </nav>
    )
}
export default Menu