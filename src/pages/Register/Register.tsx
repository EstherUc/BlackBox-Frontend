import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";

import {
    UserPlus,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    AlertCircle
} from "lucide-react";

import type { RegisterBody } from "../../models/user.model";
import { register } from "../../services/authService";
import { validateRegisterForm, hasErrors } from "../../services/ValidatorService";
import type { RegisterErrors } from "../../services/ValidatorService";
import styles from "./Register.module.css";


//Valores iniciales del formulario.
const initialForm: RegisterBody = {
    username: "",
    email: "",
    password: "",
    passwordRepeat: ""
};


export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState<RegisterBody>(initialForm);
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [serverError, setServerError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordRepeat, setShowPasswordRepeat] = useState(false);


    //ACTUALIZAMOS LOS CAMPOS DEL FORMULARIO

    function handleChange(field: keyof RegisterBody, value: string) {

        setForm(previous => ({ ...previous,[field]: value }));

        // Limpiamos el error del campo que está modificando el usuario.
        setErrors(previous => ({ ...previous, [field]: "" }));

        setServerError(null);

    }


    //ENVIAMOS EL FORMULARIO DE REGISTRO

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault(); //Evita que el formulario provoque una recarga completa de la página

        if (isSubmitting) {
            return;
        }

        setServerError(null);

        const validationErrors = validateRegisterForm(form);

        setErrors(validationErrors);

        if (hasErrors(validationErrors)) {
            return;
        }

        setIsSubmitting(true);

        try {

            await register(form);

            //cuando se registra correctamente redirigimos a Login
            navigate("/login", { replace: true, state: { registered: true } });

        } catch (error) {

            setServerError(
                error instanceof Error
                    ? error.message
                    : "No se ha podido completar el registro"
            );

        } finally {

            setIsSubmitting(false);

        }

    }


    return (

        <section className={styles.register}>

            <div className={styles.register__panel}>

                {/* CABECERA */}

                <header className={styles.register__header}>

                    <UserPlus className={styles.register__headerIcon} aria-hidden="true" />

                    <span className={styles.register__label}>NUEVO INVESTIGADOR</span>

                    <h1>Crear cuenta</h1>

                    <p>
                        Regístrate para acceder a las investigaciones
                        clasificadas de BLACKBOX.
                    </p>

                </header>


                {/* FORMULARIO */}

                <form
                    className={styles.register__form}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-busy={isSubmitting}
                >

                    {/* NOMBRE DE USUARIO */}

                    <div className={styles.register__field}>

                        <label htmlFor="username">Nombre de usuario</label>

                        <div className={styles.register__inputWrapper}>

                            <User size={20} aria-hidden="true" />

                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Tu nombre de investigador"
                                autoComplete="username"
                                value={form.username}
                                onChange={event =>
                                    handleChange("username", event.target.value)
                                }
                                aria-invalid={Boolean(errors.username)}
                                aria-describedby={
                                    errors.username ? "username-error" : undefined
                                }
                                disabled={isSubmitting}
                                required
                            />

                        </div>

                        {errors.username && (
                            <span id="username-error" className={styles.register__fieldError} >
                                {errors.username}
                            </span>
                        )}

                    </div>


                    {/* EMAIL */}

                    <div className={styles.register__field}>

                        <label htmlFor="email">Correo electrónico</label>

                        <div className={styles.register__inputWrapper}>

                            <Mail size={20} aria-hidden="true" />

                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="usuario@email.com"
                                autoComplete="email"
                                value={form.email}
                                onChange={event =>
                                    handleChange("email", event.target.value)
                                }
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={
                                    errors.email ? "email-error" : undefined
                                }
                                disabled={isSubmitting}
                                required
                            />

                        </div>

                        {errors.email && (
                            <span id="email-error" className={styles.register__fieldError} >
                                {errors.email}
                            </span>
                        )}

                    </div>


                    {/* CONTRASEÑA */}

                    <div className={styles.register__field}>

                        <label htmlFor="password">Contraseña</label>

                        <div className={styles.register__inputWrapper}>

                            <Lock size={20} aria-hidden="true" />

                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Introduce tu contraseña"
                                autoComplete="new-password"
                                value={form.password}
                                onChange={event =>
                                    handleChange("password", event.target.value)
                                }
                                aria-invalid={Boolean(errors.password)}
                                aria-describedby={
                                    errors.password
                                        ? "password-hint password-error"
                                        : "password-hint"
                                }
                                disabled={isSubmitting}
                                required
                            />

                            <button
                                type="button"
                                className={styles.register__toggle}
                                onClick={() => setShowPassword(previous => !previous)}
                                aria-label={
                                    showPassword
                                        ? "Ocultar contraseña"
                                        : "Mostrar contraseña"
                                }
                            >
                                {showPassword
                                    ? <EyeOff size={20} />
                                    : <Eye size={20} />}
                            </button>

                        </div>

                        <small id="password-hint" className={styles.register__hint} >
                            Mínimo 8 caracteres, una mayúscula,
                            una minúscula, un número y un símbolo.
                        </small>

                        {errors.password && (
                            <span id="password-error" className={styles.register__fieldError} >
                                {errors.password}
                            </span>
                        )}

                    </div>


                    {/* CONFIRMACIÓN DE CONTRASEÑA */}

                    <div className={styles.register__field}>

                        <label htmlFor="passwordRepeat">Confirmar contraseña</label>

                        <div className={styles.register__inputWrapper}>

                            <Lock size={20} aria-hidden="true" />

                            <input
                                id="passwordRepeat"
                                name="passwordRepeat"
                                type={showPasswordRepeat ? "text" : "password"}
                                placeholder="Repite tu contraseña"
                                autoComplete="new-password"
                                value={form.passwordRepeat}
                                onChange={event =>
                                    handleChange("passwordRepeat", event.target.value)
                                }
                                aria-invalid={Boolean(errors.passwordRepeat)}
                                aria-describedby={
                                    errors.passwordRepeat
                                        ? "passwordRepeat-error"
                                        : undefined
                                }
                                disabled={isSubmitting}
                                required
                            />

                            <button
                                type="button"
                                className={styles.register__toggle}
                                onClick={() =>
                                    setShowPasswordRepeat(previous => !previous)
                                }
                                aria-label={
                                    showPasswordRepeat
                                        ? "Ocultar confirmación de contraseña"
                                        : "Mostrar confirmación de contraseña"
                                }
                            >
                                {showPasswordRepeat
                                    ? <EyeOff size={20} />
                                    : <Eye size={20} />}
                            </button>

                        </div>

                        {errors.passwordRepeat && (
                            <span id="passwordRepeat-error" className={styles.register__fieldError} >
                                {errors.passwordRepeat}
                            </span>
                        )}

                    </div>


                    {/* ERRORES DEVUELTOS POR LA API */}

                    {serverError && (

                        <div className={styles.register__serverError} role="alert" >
                            <AlertCircle size={20} aria-hidden="true" />
                            <span>{serverError}</span>
                        </div>

                    )}


                    {/* BOTÓN DE REGISTRO */}

                    <button
                        type="submit"
                        className={styles.register__submit}
                        disabled={isSubmitting}
                    >

                        <UserPlus size={20} aria-hidden="true" />

                        {isSubmitting
                            ? "Creando cuenta..."
                            : "Crear cuenta"}

                    </button>

                </form>


                {/* ENLACE AL INICIO DE SESIÓN */}

                <div className={styles.register__footer}>

                    <span>¿Ya tienes una cuenta?</span>

                    <Link to="/login">Iniciar sesión</Link>

                </div>

            </div>

        </section>

    );
}