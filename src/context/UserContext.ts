import { createContext, useContext } from "react";
import type { User, LoginBody } from "../models/user.model";


//Estructura del contexto de usuario.
interface UserContextValue {
    user: User | null;
    isLoading: boolean;
    error: string | null;
    login: (credentials: LoginBody) => Promise<void>;
    logout: () => Promise<void>;
}


//Creamos el contexto.
export const UserContext = createContext<UserContextValue | null>(null);


//Hook personalizado para acceder al contexto.
export function useUser(): UserContextValue {

    const context = useContext(UserContext);

    if (!context) {
        throw new Error(
            "useUser tiene que utilizarse dentro de UserProvider"
        );
    }

    return context;
}