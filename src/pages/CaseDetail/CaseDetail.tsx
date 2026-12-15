import { useState, useEffect } from "react";
import { Link, useLoaderData, useNavigate } from "react-router";
import type { LoaderFunctionArgs } from "react-router";
import {
    House,
    ChevronRight,
    FolderOpen,
    Puzzle,
    Lock,
    User,
    UserPlus,
    Box,
    CirclePlay,
    CircleCheck,
    LockOpen,
    RotateCcw
} from "lucide-react";

import { useUser } from "../../context/UserContext";
import { fetchCaseById, fetchCases } from "../../services/caseService";
import { fetchSessions, startSession } from "../../services/sessionService";
import { getCaseStatus } from "../../utils/caseUtils";
import type { Session } from "../../models/session.model";

import styles from "./CaseDetail.module.css";



//LOADER: recuperamos el caso a partir del ID de la URL y sus casos
export async function caseDetailLoader({ params, request }: LoaderFunctionArgs) {

     const { id } = params;

    if (!id) {
        throw new Response("Identificador del caso no encontrado", {
            status: 400
        });
    }

    const caseData = await fetchCaseById(id, request.signal);
    const cases = await fetchCases(request.signal);

    return { caseData, cases };

}




export default function CaseDetail() {

    const { caseData, cases } = useLoaderData<typeof caseDetailLoader>();
    const { user, isLoading } = useUser();
    const navigate = useNavigate();
    const [sessions, setSessions] = useState<Session[]>([]);
    const [loadingSessions, setLoadingSessions] = useState(true);
    const [isSending, setIsSending] = useState(false);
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

    }, [user, caseData._id]);


    //Obtenemos el estado del caso
    const status = getCaseStatus(caseData, cases, sessions);

    //Buscamos si existe una partida activa de este caso
    const activeSession = sessions.find(session =>
        session.caseId === caseData._id && session.status === "active"
    );


    //Iniciamos una partida nueva
    async function handleStart() {   //crea una partida en MongoDB y nos lleva a la pantalla de juego utilizando su identificador

        if (!user || isSending || loadingSessions || status === "locked") return;

        setError("");
        setIsSending(true);

        try {
            const session = await startSession(caseData._id);
            navigate(`/game/${session._id}`);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error al iniciar la investigación");
        } finally {
            setIsSending(false);
        }
    }



    return (

        <section className={styles.caseDetail}>

            <div className={styles.caseDetail__container}>

                {/* RUTA DE NAVEGACIÓN */}

                <nav className={styles.caseDetail__breadcrumb} aria-label="Ruta de navegación" >

                    <Link to="/" aria-label="Inicio">
                        <House size={20} />
                    </Link>

                    <ChevronRight size={16} aria-hidden="true" />

                    <Link to="/cases">Casos</Link>

                    <ChevronRight size={16} aria-hidden="true" />

                    <span aria-current="page">
                        Caso {String(caseData.order).padStart(2, "0")}
                    </span>

                </nav>


                <div className={styles.caseDetail__grid}>

                    {/* EXPEDIENTE FÍSICO */}
                    <div className={styles.caseDetail__dossier}>

                        <div className={styles.caseDetail__photo}>
                            {caseData.image ? (
                                <img
                                    src={caseData.image}
                                    alt={caseData.title}
                                    className={styles.caseDetail__image}
                                />
                            ) : (
                                <div className={styles.caseDetail__placeholder}>
                                    <FolderOpen size={64} />
                                </div>
                            )}
                            <span className={styles.caseDetail__stamp}>CLASIFICADO</span>

                        </div>

                        {/* INFORMACIÓN IMPRESA DEL EXPEDIENTE */}
                        <div className={styles.caseDetail__document}>
                            <dl className={styles.caseDetail__metadata}>
                                <div>
                                    <dt>Expediente:</dt>
                                    <dd>{caseData.code}</dd>
                                </div>
                                <div>
                                    <dt>Estado:</dt>
                                    <dd>Clasificado</dd>
                                </div>
                                <div>
                                    <dt>Expedientes:</dt>
                                    <dd>3</dd>
                                </div>
                                <div>
                                    <dt>Enigmas:</dt>
                                    <dd>9</dd>
                                </div>
                            </dl>
                            <div className={styles.caseDetail__seal} aria-hidden="true">
                                <Box />
                            </div>
                        </div>
                    </div>

                    {/* INFORMACIÓN DIGITAL DEL CASO */}
                    <div className={styles.caseDetail__content}>

                        <span className={styles.caseDetail__code}>{caseData.code}</span>
                        <h1 className={styles.caseDetail__title}>{caseData.title}</h1>
                        <p className={styles.caseDetail__description}>{caseData.description}</p>


                        {/* DATOS DE LA INVESTIGACIÓN */}
                        <div className={styles.caseDetail__info}>

                            <div className={styles.caseDetail__stat}>
                                <FolderOpen size={30} />
                                <div>
                                    <strong>3</strong>
                                    <span>Expedientes</span>
                                </div>
                            </div>

                            <div className={styles.caseDetail__stat}>
                                <Puzzle size={30} />
                                <div>
                                    <strong>9</strong>
                                    <span>Enigmas</span>
                                </div>
                            </div>

                        </div>

                        {/* PANEL DE ACCESO */}

                        <div className={styles.caseDetail__access}>

                            {isLoading || (user && loadingSessions) ? (
                            
                                <p>Comprobando acceso a la investigación...</p>
                            
                            ) : !user ? (
                            
                                <>
                                    <div className={styles.caseDetail__accessHeader}>
                                        <Lock size={26} />
                                        <h2>Acceso restringido</h2>
                                    </div>
                            
                                    <p>
                                        Inicia sesión o regístrate en BLACKBOX
                                        para resolver esta investigación.
                                    </p>
                            
                                    <div className={styles.caseDetail__actions}>

                                        <Link
                                            to="/login"
                                            state={{ from: `/cases/${caseData._id}` }}
                                            className={styles.caseDetail__primary}
                                        >
                                            <User size={20} />
                                            Iniciar sesión
                                        </Link>
                            
                                        <Link to="/register" className={styles.caseDetail__secondary} >
                                            <UserPlus size={20} />
                                            Registrarse
                                        </Link>

                                    </div>
                                </>

                            ) : status === "locked" ? (
                            
                                <>
                                    <div className={`${styles.caseDetail__accessHeader} ${styles.caseDetail__locked}`}>
                                        <Lock size={26} />
                                        <h2>Investigación bloqueada</h2>
                                    </div>
                            
                                    <p>Debes completar la investigación anterior para desbloquear este caso.</p>
                            
                                    <Link to="/cases" className={styles.caseDetail__secondary}>
                                        <FolderOpen size={20} />
                                        Volver a casos
                                    </Link>
                                </>

                            ) : activeSession ? (
                            
                                <>
                                    <div className={`${styles.caseDetail__accessHeader} ${styles.caseDetail__active}`}>
                                        <CirclePlay size={26} />
                                        <h2>
                                            {status === "completed"
                                                ? "Repetición en curso"
                                                : "Investigación en curso"}
                                        </h2>
                                    </div>
                                            
                                    <p>
                                        Tienes una partida activa. Continúa desde donde lo dejaste.
                                    </p>
                                            
                                    <div className={styles.caseDetail__progress}>
                                        <span>
                                            Enigmas resueltos: {
                                                (activeSession.currentFile - 1) * 3 +
                                                (activeSession.currentEnigma - 1)
                                            } / 9
                                        </span>
                                        
                                        <span>Vidas restantes: {activeSession.remainingLives} / 6</span>
                                    </div>
                                        
                                    <Link to={`/game/${activeSession._id}`} className={styles.caseDetail__primary} >
                                        <CirclePlay size={20} />
                                        Continuar investigación
                                    </Link>
                                </>

                            ) : status === "completed" ? (
                            
                                <>
                                    <div className={`${styles.caseDetail__accessHeader} ${styles.caseDetail__completed}`}>
                                        <CircleCheck size={26} />
                                        <h2>Investigación completada</h2>
                                    </div>
                            
                                    <p>
                                        Ya has resuelto esta investigación.
                                        Puedes repetirla, pero no conseguirás nuevos puntos.
                                    </p>
                            
                                    <button
                                        type="button"
                                        className={styles.caseDetail__primary}
                                        onClick={handleStart}
                                        disabled={isSending}
                                    >
                                        <RotateCcw size={20} />
                                        {isSending ? "Cargando..." : "Repetir investigación"}
                                    </button>
                                </>

                            ) : (
                            
                                <>
                                    <div className={`${styles.caseDetail__accessHeader} ${styles.caseDetail__available}`}>
                                        <LockOpen size={26} />
                                        <h2>Investigación disponible</h2>
                                    </div>
                            
                                    <p>
                                        Estás autorizado para acceder a los expedientes.
                                        Dispones de seis vidas para resolver los nueve enigmas.
                                    </p>
                            
                                    <button
                                        type="button"
                                        className={styles.caseDetail__primary}
                                        onClick={handleStart}
                                        disabled={isSending}
                                    >
                                        <CirclePlay size={20} />
                                        {isSending ? "Cargando..." : "Iniciar caso"}
                                    </button>
                                </>

                            )}

                            {error && (
                                <p className={styles.caseDetail__error} role="alert">{error}</p>
                            )}

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}