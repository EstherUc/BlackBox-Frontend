import {
    Link,
    useRouteError,
    isRouteErrorResponse
} from "react-router";

import {
    AlertTriangle,
    House,
    FolderOpen
} from "lucide-react";

import { ApiError } from "../../services/apiServices";
import styles from "./ErrorPage.module.css";


export default function ErrorPage() {

    //recuperamos el error detectado por React Router.
    const error = useRouteError();  //el tipo q devuelve es unknown. Hay que comprobar qué es

    let status = 500;
    let message = "Se ha producido un error inesperado.";


    //comprobamos qué tipo de error se ha producido.
    if (isRouteErrorResponse(error)) {  //isRouteResponse identifica errores de respuesta gestionados por el propio router

        status = error.status;

        if (typeof error.data === "string") {
            message = error.data;
        }

    } else if (error instanceof ApiError) {

        status = error.status;
        message = error.message;

    } else if (error instanceof Error) {

        message = error.message;

    }


    return (

        <section className={styles.errorPage}>

            <div className={styles.errorPage__container}>

                <AlertTriangle className={styles.errorPage__icon} aria-hidden="true" />

                <span className={styles.errorPage__label}>ERROR DEL SISTEMA</span>

                <h1 className={styles.errorPage__status}>{status}</h1>

                <h2 className={styles.errorPage__title}>
                    {status === 404
                        ? "Archivo no encontrado"
                        : "No se ha podido completar la operación"}
                </h2>

                <p className={styles.errorPage__description}> {message} </p>

                <div className={styles.errorPage__actions}>

                    <Link to="/" className={styles.errorPage__primary} >
                        <House size={20} />
                        Volver al inicio
                    </Link>

                    <Link to="/cases" className={styles.errorPage__secondary} >
                        <FolderOpen size={20} />
                        Ver Casos
                    </Link>

                </div>

            </div>

        </section>

    );
}