import type { RegisterBody, LoginBody } from "../models/user.model";


//TIPOS PARA LOS ERRORES DE LOS FORMULARIOS

//keyof obtiene los nombres de las propiedades de un tipo
//Record construye un tipo asociando claves con valores

export type RegisterErrors = Partial<Record<keyof RegisterBody, string>>; 
export type LoginErrors = Partial<Record<keyof LoginBody, string>>;


//PATRONES DE VALIDACIÓN

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;


//VALIDAR NOMBRE DE USUARIO

export function validateUsername(username: string): string {

    const value = username.trim();

    if (!value) {
        return "El nombre de usuario es obligatorio";
    }

    if (value.length < 3 || value.length > 15) {
        return "El nombre de usuario debe tener entre 3 y 15 caracteres";
    }

    return "";
}


//VALIDAR EMAIL

export function validateEmail(email: string): string {

    const value = email.trim();

    if (!value) {
        return "El email es obligatorio";
    }

    if (!EMAIL_PATTERN.test(value)) {
        return "El email no tiene un formato válido";
    }

    return "";
}


//VALIDAR CONTRASEÑA

export function validatePassword(password: string): string {

    if (!password) {
        return "La contraseña es obligatoria";
    }

    if (!PASSWORD_PATTERN.test(password)) {
        return "Debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo";
    }

    return "";
}


//VALIDAR CONFIRMACIÓN DE CONTRASEÑA

export function validatePasswordRepeat( password: string, passwordRepeat: string): string {

    if (!passwordRepeat) {
        return "Debes confirmar la contraseña";
    }

    if (password !== passwordRepeat) {
        return "Las contraseñas no coinciden";
    }

    return "";
}


//VALIDAR FORMULARIO DE REGISTRO

export function validateRegisterForm( form: RegisterBody): RegisterErrors {

    return {
        username: validateUsername(form.username),
        email: validateEmail(form.email),
        password: validatePassword(form.password),
        passwordRepeat: validatePasswordRepeat(
            form.password,
            form.passwordRepeat
        )
    };
}


//VALIDAR FORMULARIO DE INICIO DE SESIÓN

export function validateLoginForm( form: LoginBody): LoginErrors {

    return {
        email: validateEmail(form.email),
        password: form.password
            ? ""
            : "La contraseña es obligatoria"
    };
}


//COMPROBAR SI EXISTEN ERRORES
//si existe al menos un mensaje de error, hasErrors() devuelve true y evitaremos enviar el formulario a la API
export function hasErrors( errors: RegisterErrors | LoginErrors): boolean {

    return Object.values(errors).some( message => Boolean(message) );
}