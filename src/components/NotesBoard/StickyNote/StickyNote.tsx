import { Trash2 } from "lucide-react";
import type { Note } from "../../../models/note.model";
import styles from "./StickyNote.module.css";


interface StickyNoteProps {
    note: Note;
    onChange: (id: string, content: string) => void;
    onDelete: (id: string) => void;
}


function StickyNote({ note, onChange, onDelete }: StickyNoteProps) {

    return (
        <article className={styles.stickyNote} style={{ backgroundColor: note.color }} >

            <span className={styles.stickyNote__pin} aria-hidden="true" />

            <textarea
                className={styles.stickyNote__content}
                value={note.content}
                onChange={e => onChange(note.id, e.target.value)}
                placeholder="Escribe una pista..."
                aria-label="Contenido de la nota"
                maxLength={500}
            />

            <button
                type="button"
                className={styles.stickyNote__delete}
                onClick={() => onDelete(note.id)}
                aria-label="Eliminar nota"
            >
                <Trash2 size={18} />
            </button>

        </article>
    );
}

export default StickyNote;