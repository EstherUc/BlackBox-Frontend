import { apiRequest } from "./apiServices";
import type { Session } from "../models/session.model";


//TODAS LAS PARTIDAS DEL USUARIO
export const fetchSessions = async (signal?: AbortSignal): Promise<Session[]> => {
    return apiRequest<Session[]>("/sessions", { signal });
};


//UNA PARTIDA POR ID
export const fetchSessionById = async (id: string, signal?: AbortSignal): Promise<Session> => {
    return apiRequest<Session>(`/sessions/${id}`, { signal });
};


//INICIAR UNA PARTIDA
export const startSession = async (caseId: string): Promise<Session> => {
    return apiRequest<Session>("/sessions", {
        method: "POST",
        body: JSON.stringify({ caseId })
    });
};