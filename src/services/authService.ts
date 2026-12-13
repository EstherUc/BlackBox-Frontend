import { apiRequest } from "./apiServices";
import type { User, RegisterBody, LoginBody} from "../models/user.model";


//REGISTRAR UN USUARIO
export const register = async (credentials: RegisterBody): Promise<User> => {

    return apiRequest<User>("/auth/register", { method: "POST", body: JSON.stringify(credentials) });

};


//INICIAR SESIÓN
export const login = async ( credentials: LoginBody): Promise<User> => {

    return apiRequest<User>("/auth/login", { method: "POST", body: JSON.stringify(credentials) });

};


//RECUPERAR EL USUARIO AUTENTICADO
export const fetchCurrentUser = async ( signal?: AbortSignal): Promise<User> => {

    return apiRequest<User>("/auth/me", {signal});

};


//CERRAR SESIÓN
export const logout = async (): Promise<void> => {

    await apiRequest<{ message: string }>( "/auth/logout", {method: "POST"}, false );

};