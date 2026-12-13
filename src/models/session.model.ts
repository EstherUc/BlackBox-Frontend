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