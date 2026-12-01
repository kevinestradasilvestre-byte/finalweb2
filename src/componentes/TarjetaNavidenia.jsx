function Tarjetanavidenia({ titulo, descripcion, imagen }) {
    return (
        <div className="card h-100 shadow-sm border-danger">
            {imagen && (
                <img
                    src={imagen}
                    className="card-img-top"
                    alt={titulo}
                    style={{ height: '190px', objectFit: 'cover' }}
                />
            )}
            <div className="card-body">
                <h5 className="card-title text-danger">{titulo}</h5>
                <p className="card-text text-muted">{descripcion}</p>
            </div>
        </div>
    );
}

export default Tarjetanavidenia;