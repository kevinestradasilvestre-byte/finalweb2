import { Link } from 'react-router-dom';

function Navegador() {
    return (
        <nav>
            <Link to="/">|--Primera Página--|</Link>
            
            <Link to="/Segunda">|--Segunda Página--|</Link>
            <Link to="/Tercera">|--Tercera Página--|</Link>
            <Link to="/Cuarta">|--Cuarta Página--|</Link>
            <Link to="/Quinta">|--Quinta Página--|</Link>
        </nav>
    );
}

export default Navegador;