import { useState, useEffect, type FormEvent } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { fetchSessionById, fetchCurrentEnigma, submitAnswer} from "../../services/sessionService";
import type { Session, CurrentEnigma, AnswerResult} from "../../models/session.model";
import GameSidebar from "../../components/GameSidebar/GameSidebar";
import FileCard from "../../components/FileCard/FileCard";
import EnigmaCard from "../../components/EnigmaCard/EnigmaCard";
import GameResult from "../../components/GameResult/GameResult";
import Loading from "../../components/Loading/Loading";
import NotesBoard from "../../components/NotesBoard/NotesBoard";

import styles from "./Game.module.css";


function Game() {

    const { sessionId } = useParams();
    const [session, setSession] = useState<Session | null>(null);
    const [current, setCurrent] = useState<CurrentEnigma | null>(null);
    const [answer, setAnswer] = useState("");
    const [result, setResult] = useState<AnswerResult | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSending, setIsSending] = useState(false);
    const [error, setError] = useState("");
    const [showNotes, setShowNotes] = useState(false);


    //Recuperamos la partida y su enigma actual
    useEffect(() => {

        const controller = new AbortController();

        setIsLoading(true);
        setError("");
        setSession(null);
        setCurrent(null);
        setResult(null);
        setAnswer("");

        async function loadGame() {
            try {
                if (!sessionId) throw new Error("Partida no encontrada");

                const sessionData = await fetchSessionById(sessionId, controller.signal);

                if (controller.signal.aborted) return;

                setSession(sessionData);

                if (sessionData.status === "active") {
                    const enigmaData = await fetchCurrentEnigma(sessionId, controller.signal);

                    if (!controller.signal.aborted) {
                        setCurrent(enigmaData);
                    }
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error instanceof Error ? error.message : "Error al cargar la partida");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        loadGame();

        return () => controller.abort();

    }, [sessionId]);


    //Enviamos la respuesta al backend
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault();

        if (!sessionId || !answer.trim() || isSending || result?.correct) return;

        setError("");
        setIsSending(true);

        try {
            const response = await submitAnswer(sessionId, answer);
            setResult(response);
            setAnswer("");
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error al enviar la respuesta");
        } finally {
            setIsSending(false);
        }
    }


    //Recuperamos el siguiente enigma
    async function handleContinue() {

        if (!sessionId || isSending) return;

        setError("");
        setIsSending(true);

        try {
            const nextEnigma = await fetchCurrentEnigma(sessionId);
            setCurrent(nextEnigma);
            setResult(null);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error al cargar el enigma");
        } finally {
            setIsSending(false);
        }
    }


    if (isLoading) {
        return <Loading message="Recuperando expediente..." />;
    }

    if (!session || (!current && session.status === "active")) {
        return (
            <section className={styles.game}>
                <p role="alert">{error || "No se ha podido cargar la partida"}</p>
                <Link to="/cases">Volver a casos</Link>
            </section>
        );
    }


    //Recuperamos el estado actualizado de la partida
    const status = result?.status ?? session.status;
    const lives = result?.remainingLives ?? current?.remainingLives ?? session.remainingLives;

    //Calculamos los enigmas resueltos
    const progress = status === "completed"
        ? 9
        : (current ? (current.file.order - 1) * 3 + current.enigma.order - 1
            : (session.currentFile - 1) * 3 + session.currentEnigma - 1)
            + (result?.correct ? 1 : 0);


    return (
        <section className={styles.game}>
            <div className={styles.game__container}>

                <Link to={`/cases/${session.caseId}`} className={styles.game__back}>
                    <ArrowLeft size={18} />
                    Volver al caso
                </Link>

                {status !== "active" ? (

                    <GameResult session={session} result={result} />

                ) : current && (

                    <div className={styles.game__layout}>

                        <GameSidebar
                            title={current.caseTitle}
                            image={current.caseImage}
                            lives={lives}
                            progress={progress}
                            currentFile={current.file.order}
                            onOpenNotes={() => setShowNotes(true)}
                        />

                        <div className={styles.game__content}>

                            <FileCard file={current.file} />

                            <EnigmaCard
                                enigma={current.enigma}
                                answer={answer}
                                result={result}
                                isSending={isSending}
                                onChange={setAnswer}
                                onSubmit={handleSubmit}
                                onContinue={handleContinue}
                            />

                            {error && (
                                <p className={styles.game__error} role="alert">
                                    {error}
                                </p>
                            )}

                        </div>

                    </div>

                )}

            </div>

            {/* TABLERO DE NOTAS */}

            {showNotes && current && status === "active" && (
                <NotesBoard
                    key={`${session.userId}-${session.caseId}`}
                    userId={session.userId}
                    caseId={session.caseId}
                    caseTitle={current.caseTitle}
                    onClose={() => setShowNotes(false)}
                />
            )}

        </section>
    );
}

export default Game;