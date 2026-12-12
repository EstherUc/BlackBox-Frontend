import { useState, useEffect } from "react";
import { fetchCases } from "../../services/caseService";
import type { Case } from "../../models/case.model";
import CaseCard from "../../components/CaseCard/CaseCard";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import { FolderOpen } from "lucide-react";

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

            <div className={styles.cases__container}>

                <SectionHeader
                    title="Casos de investigación"
                    description="Explora las investigaciones disponibles. Inicia sesión para resolverlas."
                    level="h1"
                    variant="left"
                    icon={FolderOpen}
                />

                {loading && (
                    <p className={styles.cases__message} role="status">
                        Cargando investigaciones...
                    </p>
                )}

                {error && (
                    <p
                        className={`${styles.cases__message} ${styles.cases__message_error}`}
                        role="alert"
                    >
                        {error}
                    </p>
                )}

                {!loading && !error && cases.length === 0 && (
                    <p className={styles.cases__message}>
                        No hay investigaciones disponibles.
                    </p>
                )}

                {!loading && !error && (
                    <div className={styles.cases__grid}>

                        {cases.map(caseData => (
                            <CaseCard
                                key={caseData._id}
                                caseData={caseData}
                            />
                        ))}

                    </div>
                )}

            </div>

        </section>
    );



}