import ContadorNavidad from './componentes/ContadorNavidad.jsx';

function Cuarta() {
    return (
        <div className="container my-4">
            <header className="text-center mb-4">
                <h1 className="display-5 text-danger">Contador Navideño</h1>
                <p className="lead text-secondary">
                    Componente propio que gestiona los días faltantes mediante estado
                </p>
            </header>

            <div className="row">
                
                <section className="col-md-9 mb-4">
                    <ContadorNavidad />
                </section>

                <aside className="col-md-3 bg-light p-3 rounded shadow-sm">
                    <h4 className="text-dark">Redes Sociales:</h4>
                    <ul className="list-unstyled">
                        <li className="mb-2"><a href="https://facebook.com" className="text-decoration-none">Facebook</a></li>
                        <li className="mb-2"><a href="https://instagram.com" className="text-decoration-none">Instagram</a></li>
                        <li className="mb-2"><a href="https://twitter.com" className="text-decoration-none">Twitter / X</a></li>
                    </ul>
                </aside>
            </div>
        </div>
    );
}

export default Cuarta;