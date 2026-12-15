import { Link } from "react-router";
import { CircleCheck, CircleX, ArrowRight } from "lucide-react";
import type { Session, AnswerResult } from "../../models/session.model";
import styles from "./GameResult.module.css";



interface GameResultProps {
    session: Session;
    result: AnswerResult | null;
}



function GameResult({ session, result }: GameResultProps) {

    const completed = (result?.status ?? session.status) === "completed";
    const points = result?.pointsEarned ?? session.pointsEarned;
    const lives = result?.remainingLives ?? session.remainingLives;

    return (
        <section className={styles.gameResult}>

            {completed ? (
                <CircleCheck className={styles.gameResult__success} size={64} />
            ) : (
                <CircleX className={styles.gameResult__error} size={64} />
            )}

            <h1>
                {completed
                    ? "Investigación completada"
                    : "Investigación fallida"}
            </h1>

            {completed ? (
                <>
                    {result?.explanation && <p>{result.explanation}</p>}
                    {result?.completionMessage && <p>{result.completionMessage}</p>}

                    <div className={styles.gameResult__stats}>
                        <span>Enigmas resueltos: 9/9</span>
                        <span>Vidas restantes: {lives}/6</span>
                        <span>Puntos conseguidos: {points}</span>
                    </div>
                </>
            ) : (
                <p>Te has quedado sin vidas. Puedes volver a intentarlo.</p>
            )}

            <Link to={completed ? "/cases" : `/cases/${session.caseId}`} className={styles.gameResult__button} >
                {completed ? "Volver a investigaciones" : "Volver al caso"}
                <ArrowRight size={20} />
            </Link>

        </section>
    );
}

export default GameResult;