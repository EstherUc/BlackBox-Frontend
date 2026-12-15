import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { UserContext } from "./UserContext";
import type { User, LoginBody } from "../models/user.model";

import {
    login as loginRequest,
    logout as logoutRequest,
    fetchCurrentUser
} from "../services/authService";

import { ApiError } from "../services/apiServices";


//Props del proveedor.
interface UserProviderProps {
    children: ReactNode;
}


export default function UserProvider({ children }: UserProviderProps) {

    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    // RECUPERAMOS LA SESIÓN AL INICIAR LA APLICACIÓN

    useEffect(() => {

        const controller = new AbortController();

        async function loadUser() {

            try {

                const currentUser = await fetchCurrentUser(controller.signal);

                if (!controller.signal.aborted) {
                    setUser(currentUser);
                }

            } catch (error) {

                if (controller.signal.aborted) {
                    return;
                }

                setUser(null);

                // No tener una sesión iniciada no es un error
                // para el funcionamiento de la aplicación.
                if (error instanceof ApiError &&
                    (error.status === 401 || error.status === 404)) {

                    return;
                }

                setError(error instanceof Error
                            ? error.message
                            : "No se ha podido recuperar la sesión"
                );

            } finally {

                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }

            }
        }

        loadUser();

        return () => controller.abort();

    }, []);


    //INICIAR SESIÓN
    async function login(credentials: LoginBody): Promise<void> {

        const currentUser = await loginRequest(credentials);

        setUser(currentUser);
        setError(null);

    }


    // CERRAR SESIÓN
    async function logout(): Promise<void> {

        await logoutRequest();

        setUser(null);
        setError(null);

    }


    return (

        <UserContext.Provider
            value={{
                user,
                isLoading,
                error,
                login,
                logout
            }}
        >

            {children}

        </UserContext.Provider>

    );
}