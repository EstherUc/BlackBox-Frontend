const API_URL = import.meta.env.VITE_API_URL;


//ERROR PERSONALIZADO DE LA API
export class ApiError extends Error {

    readonly status: number;

    constructor(message: string, status: number) {

        super(message);

        this.name = "ApiError";
        this.status = status;
    }
}


//FUNCIÓN GENÉRICA PARA REALIZAR PETICIONES A LA API
//RequestInit permite indicar el método HTTP, el body, vla señal de cancelación y otras opciones de fetch
export const apiRequest = async <T>( endpoint: string, options: RequestInit = {}, unwrapData: boolean = true): Promise<T> => {

    const headers = new Headers(options.headers);

    //Indicamos el formato JSON cuando enviamos datos.
    if (options.body && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        credentials: "include",
        headers
    });


    const contentType = response.headers.get("Content-Type");   //consultamos el formato de la respuesta del servidor

    const result = contentType?.includes("application/json")
        ? await response.json()
        : null;


    if (!response.ok) {
        throw new ApiError(
            result?.error || `Error HTTP ${response.status}`,
            response.status
        );
    }

    //Se permiten respuestas correctas sin contenido
    if (response.status === 204) {     
        return undefined as T;
    }


    //Se permiten respuestas que no contienen la propiedad data.
    if (!unwrapData) {
        return result as T;
    }


    //comprobar que la respuesta contiene los datos esperados.
    if (!result || typeof result !== "object" || !("data" in result)) {
        throw new Error("Formato de respuesta inesperado");
    }

    return result.data;
};