import Tarjetanavidenia from './componentes/TarjetaNavidenia.jsx';

function Primera() {
    return (
        <div className="container my-4">
            <header className="text-center mb-4">
                <h1 className="display-4 text-danger">¡Feliz Navidad! 🎄</h1>
                <p className="lead text-secondary">Navidad ya se acerca!!!<br/>¿Están preparados?</p>
            </header>

            <div className="row">
                <section className="col-md-9">
                    <h2 className="mb-3"></h2>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <Tarjetanavidenia
                                titulo="Espíritu de Paz"
                                descripcion="Encuentros familiares, luces y actividades especiales para compartir estas fiestas."
                                imagen="./public/imagen1.png"
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <Tarjetanavidenia
                                titulo="Regalos y Alegría"
                                descripcion="Ideas sencillas y detalles pensados para sorprender a quienes más quieres."
                                imagen="./public/imagen2.png"
                            />
                        </div>
                    </div>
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

export default Primera;