import type { FormEvent } from "react";
import { ArrowRight, Send, ZoomIn } from "lucide-react";
import type { Enigma, AnswerResult } from "../../models/session.model";
import styles from "./EnigmaCard.module.css";

interface EnigmaCardProps {
    enigma: Enigma;
    answer: string;
    result: AnswerResult | null;
    isSending: boolean;
    onChange: (value: string) => void;
    onSubmit: (e: FormEvent<HTMLFormElement>) => void;
    onContinue: () => void;
}


function EnigmaCard({enigma, answer, result, isSending,onChange, onSubmit, onContinue}: EnigmaCardProps) {

    return (
        <section className={`${styles.enigmaCard} ${result?.correct ? styles.enigmaCard_solved : ""}`}>

            <div className={styles.enigmaCard__header}>
                <h2>{enigma.title}</h2>

                <span className={styles.enigmaCard__label}>ENIGMA 0{enigma.order} / 03</span>
            </div>

            {/* EVIDENCIAS */}

            <div className={styles.enigmaCard__evidence}>
                <p>{enigma.content}</p>

                {enigma.image && (
                    <a
                        href={enigma.image}
                        target="_blank"   //abrimos la imagen en una nueva pestaña
                        rel="noopener noreferrer"
                        className={styles.enigmaCard__imageLink}
                    >
                        <img src={enigma.image} alt={`Evidencia: ${enigma.title}`} />

                        <span>
                            <ZoomIn size={16} />
                            Ampliar evidencia
                        </span>
                    </a>
                )}
            </div>

            <h3>{enigma.question}</h3>

            {/* RESULTADO Y RESPUESTA */}

            {result?.correct ? (

                <div className={styles.enigmaCard__feedback}>

                    <h3 className={styles.enigmaCard__success}>Respuesta correcta</h3>

                    <p>{result.explanation}</p>

                    <button
                        type="button"
                        className={styles.enigmaCard__button}
                        onClick={onContinue}
                        disabled={isSending}
                    >
                        {isSending ? "Cargando..." : "Continuar"}
                        <ArrowRight size={20} />
                    </button>

                </div>

            ) : (

                <form className={styles.enigmaCard__form} onSubmit={onSubmit}>

                    {result && !result.correct && (
                        <p className={styles.enigmaCard__error} role="alert">
                            Respuesta incorrecta. Has perdido una vida.
                        </p>
                    )}


                    <div className={styles.enigmaCard__actions}>

                        <input
                            id="answer"
                            type="text"
                            value={answer}
                            onChange={e => onChange(e.target.value)}
                            placeholder="Introduce tu respuesta..."
                            aria-label="Tu respuesta"
                            autoComplete="off"
                            disabled={isSending}
                            required
                        />

                        <button
                            type="submit"
                            className={styles.enigmaCard__button}
                            disabled={isSending || !answer.trim()}
                        >
                            <Send size={18} />
                            {isSending ? "Comprobando..." : "Verificar respuesta"}
                        </button>

                    </div>

                </form>

            )}

        </section>
    );
}

export default EnigmaCard;