function Tercera() {
    const imagenesNavidad = [
        {
            id: 1,
            titulo: 'Árbol Iluminado',
            src: './public/imagen1.png',
        },
        {
            id: 2,
            titulo: 'Esferas y Adornos',
            src: './public/imagen2.png',
        },
        {
            id: 3,
            titulo: 'Cajas de Regalo',
            src: './public/imagen3.png',
        },
        {
            id: 4,
            titulo: 'Luces en la Noche',
            src: './public/imagen4.jpeg',
        },
        {
            id: 5,
            titulo: 'Decoración de Invierno',
            src: './public/imagen5.png',
        },
        {
            id: 6,
            titulo: 'Ambiente Festivo',
            src: './public/imagen6.png',
        },
    ];

    return (
        <div className="container my-4">
            <header className="text-center mb-4">
                <h1 className="display-5 text-danger">Catálogo Visual Navideño</h1>
                <p className="lead text-secondary">Grilla de 6 imágenes de temporada</p>
            </header>

            <div className="row">
                <section className="col-md-9 mb-4">
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
                        {imagenesNavidad.map((item) => (
                            <div className="col" key={item.id}>
                                <div className="card h-100 shadow-sm">
                                    <img
                                        src={item.src}
                                        className="card-img-top"
                                        alt={item.titulo}
                                        style={{ height: '180px', objectFit: 'cover' }}
                                    />
                                    <div className="card-body p-2 text-center">
                                        <small className="text-muted">{item.titulo}</small>
                                    </div>
                                </div>
                            </div>
                        ))}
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

export default Tercera;