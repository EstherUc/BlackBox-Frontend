const API_URL = import.meta.env.VITE_API_URL;



//Función genérica para realizar peticiones a la API.
//options: RequestInit - permite indicar el método HTTP, el Body, la señal de cancelación y otras opciones de fetch.
export const apiRequest = async <T>( endpoint: string, options: RequestInit = {}): Promise<T> => {

    const headers = new Headers(options.headers);

    
    if (options.body && !headers.has("Content-Type")) { //indicamos el formato JSON cuando enviamos datos.
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        credentials: "include",  //Permite que el navegador envíe y reciba las cookies de autenticación en las peticiones entre el frontend y backend
        headers
    });

    // Permitimos respuestas correctas sin contenido
    if (response.status === 204) {
        return undefined as T;
    }
    
    
    //Convertimos la respuesta a JSON si contiene este formato.

    const contentType = response.headers.get("Content-Type"); //Consultamos el formato de la respuesta del servidor

    const result = contentType?.includes("application/json") //Comprobamos si la respuesta es JSON antes de intentar convertirla
        ? await response.json()
        : null;

    //Comprobamos si la API ha devuelto un error.
    if (!response.ok) {
        throw new Error(result?.error || `Error HTTP ${response.status}`);
    }


    // Comprobamos que la respuesta contiene los datos esperados.
    if (!result || typeof result !== "object" || !("data" in result)) {
        throw new Error("Formato de respuesta inesperado");
    }


    return result.data;
};