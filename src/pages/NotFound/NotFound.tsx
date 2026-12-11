import { Link } from "react-router";

function NotFound() {
    return (
        <section>
            <h1>Error 404</h1>
            <h2>Archivo no localizado</h2>

            <p>El recurso solicitado no existe en el sistema BLACKBOX.</p>

            <Link to="/">Volver al inicio</Link>
        </section>
    );
}

export default NotFound;