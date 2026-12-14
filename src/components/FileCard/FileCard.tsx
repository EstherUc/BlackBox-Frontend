import { FolderOpen } from "lucide-react";
import type { GameFile } from "../../models/session.model";
import styles from "./FileCard.module.css";



interface FileCardProps {
    file: GameFile;
}



function FileCard({ file }: FileCardProps) {

    return (
        <section className={styles.fileCard}>

            <div className={styles.fileCard__header}>
                <h2>{file.title}</h2>
                
                <span className={styles.fileCard__label}>
                    <FolderOpen size={18} />
                    EXPEDIENTE 0{file.order} / 03
                </span>
            </div>

            <p>{file.intro}</p>

            {file.image && (<img src={file.image} alt={file.title} />)}

        </section>
    );
}

export default FileCard;