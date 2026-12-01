import { useState } from 'react';
import Tarjetanavidenia from './componentes/TarjetaNavidenia.jsx';

function Quinta() {
    const mensajes = [
        {
            saludo: 'Paz y unión en casa',
            texto: 'Que estas fiestas traigan tranquilidad, buenos momentos en familia y un cierre de año lleno de aprendizajes.',
            acento: 'border-danger',
        },
        {
            saludo: 'Nuevas metas por delante',
            texto: 'Un brindis por lo avanzado este año y por cada proyecto que empieza a tomar forma para el próximo.',
            acento: 'border-success',
        },
        {
            saludo: 'Luz y buenos deseos',
            texto: 'Gracias por compartir este espacio navideño; que nunca falte ánimo ni motivos para celebrar.',
            acento: 'border-dark',
        },
    ];

    const [indiceMensaje, setIndiceMensaje] = useState(0);
    const [modoOscuroTarjeta, setModoOscuroTarjeta] = useState(true);

    const mensajeActual = mensajes[indiceMensaje];

    const siguienteMensaje = () => {
        setIndiceMensaje((prev) => (prev + 1) % mensajes.length);
    };

    return (
        <div className="container my-4">
            <header className="text-center mb-4">
                <h1 className="display-5 text-danger">Postal y Rincón Navideño</h1>
                <p className="lead text-secondary">
                    Sección libre combinando tarjeta propia, carrusel y estado interactivo
                </p>
            </header>

            <div className="row">
                {/* Sección de Contenido */}
                <section className="col-md-9 mb-4">
                    {/* Controles interactivos con estado */}
                    <div className="d-flex flex-wrap gap-2 mb-4">
                        <button
                            type="button"
                            className="btn btn-danger"
                            onClick={siguienteMensaje}
                        >
                            Cambiar mensaje ({indiceMensaje + 1}/{mensajes.length})
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline-dark"
                            onClick={() => setModoOscuroTarjeta((prev) => !prev)}
                        >
                            {modoOscuroTarjeta ? 'Cambiar a tarjeta clara' : 'Cambiar a tarjeta oscura'}
                        </button>
                    </div>

                    {/* Tarjeta principal con estado */}
                    <div
                        className={`card shadow-sm mb-4 ${mensajeActual.acento} ${modoOscuroTarjeta ? 'bg-dark text-light' : 'bg-white text-dark'
                            }`}
                    >
                        <div className="card-body p-4">
                            <h3 className="card-title text-danger">{mensajeActual.saludo}</h3>
                            <p className="card-text fs-5 mb-0">{mensajeActual.texto}</p>
                        </div>
                    </div>

                    {/* Mini carrusel de Bootstrap */}
                    <div
                        id="carruselEspecialP5"
                        className="carousel slide shadow-sm rounded overflow-hidden mb-4"
                        data-bs-ride="carousel"
                    >
                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <img
                                    src="./public/imagen2.png"
                                    className="d-block w-100"
                                    alt="Luces de temporada"
                                    style={{ height: '260px', objectFit: 'cover' }}
                                />
                                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-75 rounded p-2">
                                    <h6>Noches de Diciembre</h6>
                                </div>
                            </div>
                            <div className="carousel-item">
                                <img
                                    src="./public/imagen1.png"
                                    className="d-block w-100"
                                    alt="Decoración navideña"
                                    style={{ height: '260px', objectFit: 'cover' }}
                                />
                                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-75 rounded p-2">
                                    <h6>Espíritu de Celebración</h6>
                                </div>
                            </div>
                            
                        </div>

                        <button
                            className="carousel-control-prev"
                            type="button"
                            data-bs-target="#carruselEspecialP5"
                            data-bs-slide="prev"
                        >
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Anterior</span>
                        </button>
                        <button
                            className="carousel-control-next"
                            type="button"
                            data-bs-target="#carruselEspecialP5"
                            data-bs-slide="next"
                        >
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Siguiente</span>
                        </button>
                    </div>

                    {/* Reutilización de tu componente propio Tarjetanavidenia */}
                    <div className="row g-3">
                        <div className="col-md-6">
                            <Tarjetanavidenia
                                titulo="Tradición en Familia"
                                descripcion="Compartir la mesa y conversar sin prisas sigue siendo lo mejor de estas fechas."
                                imagen="./public/familia.png"
                            />
                        </div>
                        <div className="col-md-6">
                            <Tarjetanavidenia
                                titulo="Cierre del Año"
                                descripcion="Un buen momento para ordenar ideas, agradecer lo aprendido y preparar lo que viene."
                                imagen="./public/imagencierre.png"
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

export default Quinta;