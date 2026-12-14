import {
    Heart,
    FolderOpen,
    Lock,
    CircleCheck,
    Puzzle,
    StickyNote
} from "lucide-react";

import styles from "./GameSidebar.module.css";


interface GameSidebarProps {
    title: string;
    image?: string;
    lives: number;
    progress: number;
    currentFile: number;
    onOpenNotes: () => void;
}


function GameSidebar({ title, image, lives, progress, currentFile, onOpenNotes }: GameSidebarProps) {

    return (
        <aside className={styles.sidebar}>

            {image && (
                <img
                    src={image}
                    alt={title}
                    className={styles.sidebar__cover}
                />
            )}

            <div className={styles.sidebar__title}>
                <span>INVESTIGACIÓN EN CURSO</span>
                <h1>{title}</h1>
            </div>

            {/* VIDAS */}

            <div className={styles.sidebar__section}>
                <span>Vidas restantes: {lives}/6</span>

                <div className={styles.sidebar__hearts}>
                    {Array.from({ length: 6 }, (_, index) => (  //Generamos los 6 corazones
                        <Heart
                            key={index}
                            size={23}
                            className={index < lives     //según las vidas restantes aplicamos un css u otro
                                ? styles.sidebar__heart
                                : styles.sidebar__heartEmpty}
                        />
                    ))}
                </div>
            </div>

            {/* PROGRESO */}

            <div className={styles.sidebar__section}>
                <span>
                    <Puzzle size={18} />
                    Enigmas resueltos: {progress}/9
                </span>

                <div className={styles.sidebar__progress}>
                    {Array.from({ length: 9 }, (_, index) => (
                        <span
                            key={index}
                            className={index < progress
                                ? styles.sidebar__segmentActive
                                : styles.sidebar__segment}
                        />
                    ))}
                </div>
            </div>

            {/* EXPEDIENTES (solo indicadores visuales) */}

            <div className={styles.sidebar__files}>
                <h2>Expedientes</h2>

                {[1, 2, 3].map(order => (
                    <div
                        key={order}
                        className={`${styles.sidebar__file} ${order < currentFile
                                                                ? styles["sidebar__file--completed"]
                                                                : order === currentFile
                                                                    ? styles["sidebar__file--active"]
                                                                    : styles["sidebar__file--locked"] }`
                        }
                    >
                        {order < currentFile ? (
                            <CircleCheck size={18} />
                        ) : order === currentFile ? (
                            <FolderOpen size={18} />
                        ) : (
                            <Lock size={18} />
                        )}

                        <span>Expediente 0{order}</span>
                    </div>
                ))}
            </div>
        
            {/* TABLERO DE NOTAS */}

            <button
                type="button"
                className={styles.sidebar__notes}
                onClick={onOpenNotes}
            >
                <StickyNote size={20} />
                Tablero de notas
            </button>

        </aside>
    );
}

export default GameSidebar;