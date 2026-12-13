import { Link, useLoaderData } from "react-router";
import type { LoaderFunctionArgs } from "react-router";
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
import styles from "./CaseDetail.module.css";



//LOADER: recuperamos el caso a partir del ID de la URL.
export async function caseDetailLoader({ params, request }: LoaderFunctionArgs) {

    const { id } = params;

    if (!id) {
        throw new Response("Identificador del caso no encontrado", {
            status: 400
        });
    }

    return await fetchCaseById(id, request.signal);

}




export default function CaseDetail() {


    const caseData = useLoaderData<typeof caseDetailLoader>();    //recuperamos el caso devuelto por el loader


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

            </div>

        </section>
    );
}