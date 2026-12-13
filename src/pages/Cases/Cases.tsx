import { useState, useEffect } from "react";
import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { FolderOpen } from "lucide-react";
import { useUser } from "../../context/UserContext";
import { fetchCases } from "../../services/caseService";
import { fetchSessions } from "../../services/sessionService";
import type { Case, CaseStatus } from "../../models/case.model";
import type { Session } from "../../models/session.model";
import CaseCard from "../../components/CaseCard/CaseCard";
import SectionHeader from "../../components/SectionHeader/SectionHeader";

import styles from "./Cases.module.css";


//LOADER: recuperamos los casos antes de renderizar la página.
export async function casesLoader({ request }: LoaderFunctionArgs) {
    return await fetchCases(request.signal);
}


function Cases() {

    const cases = useLoaderData<typeof casesLoader>();
    const { user, isLoading } = useUser();
    const [sessions, setSessions] = useState<Session[]>([]);
    const [loadingSessions, setLoadingSessions] = useState(true);
    const [error, setError] = useState("");

    //Recuperamos las partidas del usuario conectado
    useEffect(() => {

        setSessions([]);
        setError("");

        if (!user) {
            setLoadingSessions(false);
            return;
        }

        const controller = new AbortController();
        setLoadingSessions(true);

        async function loadSessions() {
            try {
                const data = await fetchSessions(controller.signal);

                if (!controller.signal.aborted) {
                    setSessions(data);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error instanceof Error ? error.message : "Error al recuperar las partidas");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoadingSessions(false);
                }
            }
        }

        loadSessions();

        return () => controller.abort();

    }, [user]);


    //Calculamos el estado de cada caso.
    function getCaseStatus(caseData: Case): CaseStatus {

        //Tiene alguna partida completada?
        const completed = sessions.some(session => session.caseId === caseData._id && session.status === "completed" );

        if (completed) return "completed";

        //Tiene una partida activa?
        const active = sessions.some(session => session.caseId === caseData._id && session.status === "active" );

        if (active) return "active";

        //Es el primer caso?
        if (caseData.order === 1) return "available";

        //Ha completado la investigación anterior?
        const previousCase = cases.find(item => item.order === caseData.order - 1 );

        const previousCompleted = sessions.some(session => session.caseId === previousCase?._id && session.status === "completed" );

        //Si ha completado el caso anterior estará disponible, sino bloqueado
        return previousCompleted ? "available" : "locked";
    }


    return (
        <section className={styles.cases}>
            <div className={styles.cases__container}>

                <SectionHeader
                    title="Casos de investigación"
                    description={user
                        ? "Consulta tus investigaciones y continúa descubriendo la verdad."
                        : "Explora los casos disponibles. Inicia sesión para resolverlos."
                    }
                    level="h1"
                    variant="left"
                    icon={FolderOpen}
                />

                {user && error && (
                    <p className={styles.cases__message} role="alert">{error}</p>
                )}

                {cases.length === 0 ? (
                    <p className={styles.cases__message}>No hay casos disponibles.</p>
                ) : (
                    <div className={styles.cases__grid}>
                        {cases.map(caseData => (
                            <CaseCard
                                key={caseData._id}
                                caseData={caseData}
                                status={user && !isLoading && !loadingSessions && !error
                                    ? getCaseStatus(caseData)
                                    : undefined
                                }
                            />
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
}

export default Cases;