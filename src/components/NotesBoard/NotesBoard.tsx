import { StickyNote as StickyNoteIcon, Plus, X, Save } from "lucide-react";
import type { Note } from "../../models/note.model";
import StickyNote from "./StickyNote/StickyNote";
import useLocalStorage from "../../hook/useLocalStorage";
import styles from "./NotesBoard.module.css";


interface NotesBoardProps {
    userId: string;
    caseId: string;
    caseTitle: string;
    onClose: () => void;
}


const noteColors = [
    "#f5df8b",
    "#add8ce",
    "#eeb9c4",
    "#cec4eb",
    "#f3c49e"
];


function NotesBoard({ userId, caseId, caseTitle, onClose }: NotesBoardProps) {

    const storageKey = `blackbox-notes-${userId}-${caseId}`; //una clave diferente para cada usuario y caso (para evitar mezclar las anotaciones de diferentes investigaciones o usuarios)

    //Recuperamos y guardamos las notas del usuario y del caso
    const [notes, setNotes] = useLocalStorage<Note[]>(storageKey, []);

    //Creamos una nueva nota
    function addNote() {

        const newNote: Note = { id: crypto.randomUUID(), content: "",  color: noteColors[notes.length % noteColors.length] };

        setNotes([...notes, newNote]);
    }


    //Actualizamos el contenido de una nota.
    function updateNote(id: string, content: string) {

        setNotes(notes.map(note => note.id === id ? { ...note, content } : note ));
    }


    //Eliminamos una nota.
    function deleteNote(id: string) { 
        setNotes(notes.filter(note => note.id !== id));   
    }



    return (
        <div className={styles.notesBoard__overlay}>

            <section
                className={styles.notesBoard}
                role="dialog"
                aria-modal="true"
                aria-label="Tablero de notas"
            >

                <header className={styles.notesBoard__header}>

                    <StickyNoteIcon size={28} />

                    <div className={styles.notesBoard__title}>
                        <h2>Tablero de notas</h2>
                        <p>{caseTitle}</p>
                    </div>

                    <button
                        type="button"
                        className={styles.notesBoard__close}
                        onClick={onClose}
                        aria-label="Cerrar tablero"
                    >
                        <X size={24} />
                    </button>

                </header>


                <div className={styles.notesBoard__grid}>

                    {/* Recorremos el array de notas y renderizamos un componente StickyNote por cada una de ellas. */}
                    {notes.map(note => (
                        <StickyNote
                            key={note.id}
                            note={note}
                            onChange={updateNote}
                            onDelete={deleteNote}
                        />
                    ))}

                    <button
                        type="button"
                        className={styles.notesBoard__add}
                        onClick={addNote}
                    >
                        <Plus size={32} />
                        Nueva nota
                    </button>

                </div>


                <footer className={styles.notesBoard__footer}>
                    <Save size={16} />
                    Las notas se guardan automáticamente.
                </footer>

            </section>

        </div>
    );
}

export default NotesBoard;