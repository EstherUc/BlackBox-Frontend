import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import {
    House,
    ChevronRight,
    FolderOpen,
    Puzzle,
    Lock,
    User,
    UserPlus,
    Box
} from "lucide-react";

import { fetchCaseById } from "../../services/caseService";
import type { Case } from "../../models/case.model";
import styles from "./CaseDetail.module.css";


export default function CaseDetail() {

    const { id } = useParams<{ id: string }>();

    const [caseData, setCaseData] = useState<Case | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {

        const controller = new AbortController();

        async function loadCase() {

            setLoading(true);
            setError(null);
            setCaseData(null);

            try {

                if (!id) {
                    throw new Error("Identificador del caso no válido");
                }

                const data = await fetchCaseById(id, controller.signal);

                if (!controller.signal.aborted) {
                    setCaseData(data);
                }

            } catch (error) {

                if (controller.signal.aborted) return;

                setError(
                    error instanceof Error
                        ? error.message
                        : "No se ha podido recuperar la investigación"
                );

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadCase();

        
        return () => controller.abort();

    }, [id]);


    return (

        <section className={styles.caseDetail}>

            <div className={styles.caseDetail__container}>

                {/* RUTA DE NAVEGACIÓN */}

                <nav
                    className={styles.caseDetail__breadcrumb}
                    aria-label="Ruta de navegación"
                >

                    <Link to="/" aria-label="Inicio">
                        <House size={20} />
                    </Link>

                    <ChevronRight size={16} aria-hidden="true" />

                    <Link to="/cases">
                        Casos
                    </Link>

                    {caseData && (
                        <>
                            <ChevronRight size={16} aria-hidden="true" />

                            <span aria-current="page">
                                Caso {String(caseData.order).padStart(2, "0")}
                            </span>
                        </>
                    )}

                </nav>


                {/* ESTADOS DE CARGA Y ERROR */}

                {loading && (
                    <p
                        className={styles.caseDetail__message}
                        role="status"
                    >
                        Recuperando expediente...
                    </p>
                )}

                {error && (
                    <p
                        className={`${styles.caseDetail__message} ${styles.caseDetail__message_error}`}
                        role="alert"
                    >
                        {error}
                    </p>
                )}


                {!loading && !error && caseData && (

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

                                <span className={styles.caseDetail__stamp}>
                                    CLASIFICADO
                                </span>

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

                                <div
                                    className={styles.caseDetail__seal}
                                    aria-hidden="true"
                                >
                                    <Box />
                                </div>

                            </div>

                        </div>


                        {/* INFORMACIÓN DIGITAL DEL CASO */}

                        <div className={styles.caseDetail__content}>

                            <span className={styles.caseDetail__code}>
                                {caseData.code}
                            </span>

                            <h1 className={styles.caseDetail__title}>
                                {caseData.title}
                            </h1>

                            <p className={styles.caseDetail__description}>
                                {caseData.description}
                            </p>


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
                                        className={styles.caseDetail__primary}
                                    >
                                        <User size={20} />
                                        Iniciar sesión
                                    </Link>

                                    <Link
                                        to="/register"
                                        className={styles.caseDetail__secondary}
                                    >
                                        <UserPlus size={20} />
                                        Registrarse
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>
                )}

            </div>

        </section>
    );
}