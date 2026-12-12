import { apiRequest } from "./apiServices";
import type { Case } from "../models/case.model";



//LISTADO DE CASOS
export async function fetchCases(signal?: AbortSignal): Promise<Case[]> {
    return apiRequest<Case[]>("/cases", { signal });
}


//UN CASO POR ID
export async function fetchCaseById( id: string, signal?: AbortSignal): Promise<Case> {

    return apiRequest<Case>(`/cases/${id}`, { signal });

}