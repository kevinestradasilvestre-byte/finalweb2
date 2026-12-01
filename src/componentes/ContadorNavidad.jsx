import { useState } from 'react';

function calcularDiasHastaNavidad(anioObjetivo) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const navidad = new Date(anioObjetivo, 11, 25);
    navidad.setHours(0, 0, 0, 0);

    const milisegundosPorDia = 1000 * 60 * 60 * 24;
    return Math.max(0, Math.round((navidad - hoy) / milisegundosPorDia));
}

function ContadorNavidad() {
    const anioActual = new Date().getFullYear();
    const [anioNavidad, setAnioNavidad] = useState(anioActual);
    const [diasRestantes, setDiasRestantes] = useState(() =>
        calcularDiasHastaNavidad(anioActual)
    );

    const actualizarContador = (nuevoAnio) => {
        setAnioNavidad(nuevoAnio);
        setDiasRestantes(calcularDiasHastaNavidad(nuevoAnio));
    };

    return (
        <div className="card border-danger shadow-sm text-center p-4">
            <div className="card-body">
                <span className="badge bg-danger mb-2">Estado con useState</span>
                <h2 className="card-title text-danger mb-3">
                    Cuenta regresiva para Navidad {anioNavidad}
                </h2>

                <p className="display-3 fw-bold text-dark my-3">{diasRestantes}</p>
                <p className="lead text-muted mb-4">
                    {diasRestantes === 1
                        ? 'día restante para el 25 de diciembre'
                        : 'días restantes para el 25 de diciembre'}
                </p>

                <div className="d-flex justify-content-center gap-2 flex-wrap">
                    <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => actualizarContador(anioActual)}
                    >
                        Navidad {anioActual}
                    </button>
                    <button
                        type="button"
                        className="btn btn-success"
                        onClick={() => actualizarContador(anioActual + 1)}
                    >
                        Navidad {anioActual + 1}
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => actualizarContador(anioNavidad)}
                    >
                        Recalcular
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ContadorNavidad;