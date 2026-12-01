function Segunda() {
    return (
        <div className="container my-4">
            <header className="text-center mb-4">
                <h1 className="display-5 text-danger">Galería Navideña</h1>
                <p className="lead text-secondary">Carrusel de momentos y decoraciones de temporada</p>
            </header>

            <div className="row">
                {/* Sección de Contenido */}
                <section className="col-md-9 mb-4">
                    <div id="carruselNavidad" className="carousel slide shadow-sm rounded overflow-hidden" data-bs-ride="carousel">
                        <div className="carousel-indicators">
                            <button
                                type="button"
                                data-bs-target="#carruselNavidad"
                                data-bs-slide-to="0"
                                className="active"
                                aria-current="true"
                                aria-label="Slide 1"
                            ></button>
                            <button
                                type="button"
                                data-bs-target="#carruselNavidad"
                                data-bs-slide-to="1"
                                aria-label="Slide 2"
                            ></button>
                            <button
                                type="button"
                                data-bs-target="#carruselNavidad"
                                data-bs-slide-to="2"
                                aria-label="Slide 3"
                            ></button>
                        </div>

                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <img
                                    src="./public/imagen1.png"
                                    className="d-block w-100"
                                    alt="Luces navideñas"
                                    style={{ height: '380px', objectFit: 'cover' }}
                                />
                                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                                    <h5>Luces de Invierno</h5>
                                    <p>Iluminación cálida para recibir las fiestas.</p>
                                </div>
                            </div>

                            <div className="carousel-item">
                                <img
                                    src="./public/imagen2.png"
                                    className="d-block w-100"
                                    alt="Árbol y adornos navideños"
                                    style={{ height: '380px', objectFit: 'cover' }}
                                />
                                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                                    <h5>Adornos y Tradición</h5>
                                    <p>Detalles clásicos que acompañan cada reunión.</p>
                                </div>
                            </div>

                            <div className="carousel-item">
                                <img
                                    src="./public/imagen3.png"
                                    className="d-block w-100"
                                    alt="Regalos de Navidad"
                                    style={{ height: '380px', objectFit: 'cover' }}
                                />
                                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                                    <h5>Detalles para Compartir</h5>
                                    <p>Pequeños gestos para cerrar el año en familia.</p>
                                </div>
                            </div>
                        </div>

                        <button
                            className="carousel-control-prev"
                            type="button"
                            data-bs-target="#carruselNavidad"
                            data-bs-slide="prev"
                        >
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Anterior</span>
                        </button>
                        <button
                            className="carousel-control-next"
                            type="button"
                            data-bs-target="#carruselNavidad"
                            data-bs-slide="next"
                        >
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Siguiente</span>
                        </button>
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

export default Segunda;