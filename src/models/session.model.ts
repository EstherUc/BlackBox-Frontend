export type SessionStatus = "active" | "completed" | "failed";


//Datos de una partida devueltos por la API.
export interface Session {
    _id: string;
    userId: string;
    caseId: string;
    attempt: number;
    currentFile: number;
    currentEnigma: number;
    remainingLives: number;
    status: SessionStatus;
    pointsEarned: number;
    finishedAt: string | null;
    createdAt: string;
    updatedAt: string;
}



//Datos del expediente actual.
export interface GameFile {
    order: number;
    title: string;
    intro: string;
    image?: string;
}


//Datos del enigma actual.
export interface Enigma {
    order: number;
    code: string;
    title: string;
    question: string;
    content: string;
    image?: string;
}


//Información necesaria para mostrar el enigma.
export interface CurrentEnigma {
    sessionId: string;
    remainingLives: number;
    caseTitle: string;
    caseImage?: string;
    file: GameFile;
    enigma: Enigma;
}


//Resultado de enviar una respuesta.
export interface AnswerResult {
    correct: boolean;
    remainingLives: number;
    status: SessionStatus;
    currentFile?: number;
    currentEnigma?: number;
    pointsEarned?: number;
    explanation?: string;
    completionMessage?: string;
}