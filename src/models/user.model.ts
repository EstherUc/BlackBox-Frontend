export type UserRole = "user" | "admin";


//Datos públicos del usuario devueltos por la API.
export interface User {
    _id: string;
    username: string;
    email: string;
    role: UserRole;
    createdAt: string;
    updatedAt: string;
}


//Datos necesarios para registrar un usuario.
export interface RegisterBody {
    username: string;
    email: string;
    password: string;
    passwordRepeat: string;
}


//Datos necesarios para iniciar sesión.
export interface LoginBody {
    email: string;
    password: string;
}