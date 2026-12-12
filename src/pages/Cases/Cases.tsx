import { useState, useEffect } from "react";
import { fetchCases } from "../../services/caseService";
import type { Case } from "../../models/case.model";
import styles from "./Cases.module.css";


export default function Cases() {

    const [cases, setCases] = useState<Case[]>([]); //Para almacenar los casos recibidos
    const [loading, setLoading] = useState(true); //para indicar que estamos esperando los datos
    const [error, setError] = useState<string | null>(null); //para almacenar un posible mensaje de error


    useEffect(() => {

        const controller = new AbortController();

        //Recuperamos los casos de la API.
        async function loadCases() {
            try {
                const data = await fetchCases(controller.signal);
                setCases(data);

            } catch (error) {

                //No se muestra un error si se ha cancelado la petición.
                if (controller.signal.aborted) return;

                setError(
                    error instanceof Error
                        ? error.message
                        : "No se han podido recuperar los casos"
                );

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadCases();

        //Cancelamos la petición cuando se desmonta el componente.
        return () => controller.abort();

    }, []);



    return (

        <section className={styles.cases}>

            <h1>Investigaciones</h1>

            {loading && <p>Cargando investigaciones...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && cases.length === 0 && (
                <p>No hay investigaciones disponibles.</p>
            )}

            {!loading && !error && cases.map(caseData => (

                <article key={caseData._id}>
                    <h2>{caseData.title}</h2>
                    <p>{caseData.description}</p>
                </article>
                
            ))}

        </section>
    );
}