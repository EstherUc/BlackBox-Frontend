import { Link } from "react-router";
import type { Case, CaseStatus } from "../../models/case.model";
import styles from "./CaseCard.module.css";
import {
    Folder,
    Eye,
    ArrowRight,
    CircleCheck,
    CirclePlay,
    LockOpen,
    Lock
} from "lucide-react";



interface CaseCardProps {
    caseData: Case;
    status?: CaseStatus;
}

const statusLabels = {
    completed: "Completado",
    active: "En curso",
    available: "Disponible",
    locked: "Bloqueado"
};


const statusIcons = {
    completed: CircleCheck,
    active: CirclePlay,
    available: LockOpen,
    locked: Lock
};



export default function CaseCard({ caseData, status }: CaseCardProps) {

    const StatusIcon = status ? statusIcons[status] : null;

    return (

        <article className={styles.card}>

            <div className={styles.card__folder}>

                {/* PESTAÑA DE LA CARPETA */}
                <div className={styles.card__tab}>
                    CASO {String(caseData.order).padStart(2, "0")}  {/* padStart convierte el número del caso en un texto (en este caso de 2 cifras: 01, 02, etc) */}
                </div>

                <div className={styles.card__body}>

                    {/* PORTADA DEL CASO */}
                    <div className={styles.card__cover}>

                        {caseData.image ? (
                            <img
                                src={caseData.image}
                                alt={caseData.title}
                                className={styles.card__image}
                                loading="lazy"
                            />
                        ) : (
                            <div className={styles.card__placeholder}>
                                <Folder size={48} />
                            </div>
                        )}

                        <h2 className={styles.card__title}>{caseData.title}</h2>

                        {status && StatusIcon && (
                           <span className={`${styles.card__status} ${styles[`card__status--${status}`]}`}>
                               <StatusIcon size={16} aria-hidden="true" />
                               {statusLabels[status]}
                           </span>
                        )}

                    </div>

                    {/* ACCESO A LA FICHA */}
                    <Link to={`/cases/${caseData._id}`} className={styles.card__link} aria-label={`Ver detalles de ${caseData.title}`} >
                        <Eye size={18} />
                        <span>Ver detalles</span>
                        <ArrowRight size={18} className={styles.card__arrow} />
                    </Link>

                </div>

            </div>

        </article>
    );

}