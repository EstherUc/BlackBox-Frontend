import { apiRequest } from "./apiServices";
import type { Session, CurrentEnigma, AnswerResult } from "../models/session.model";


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


//ENIGMA ACTUAL DE UNA PARTIDA
export const fetchCurrentEnigma = async ( id: string, signal?: AbortSignal): Promise<CurrentEnigma> => {

    return apiRequest<CurrentEnigma>(`/sessions/${id}/enigma`, { signal });
};


//ENVIAR LA RESPUESTA DE UNA PARTIDA
export const submitAnswer = async (id: string, answer: string): Promise<AnswerResult> => {

    return apiRequest<AnswerResult>(`/sessions/${id}/answer`, { method: "POST",  body: JSON.stringify({ answer }) });
};