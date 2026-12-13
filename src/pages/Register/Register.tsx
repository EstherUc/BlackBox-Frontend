import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { UserPlus, User, Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useUser } from "../../context/UserContext";
import { register } from "../../services/authService";
import { validateRegisterForm, hasErrors, type RegisterErrors } from "../../services/ValidatorService";
import type { RegisterBody } from "../../models/user.model";

import styles from "./Register.module.css";


const EMPTY_FORM: RegisterBody = {
    username: "",
    email: "",
    password: "",
    passwordRepeat: ""
};


function Register() {

    const { user, isLoading } = useUser();
    const navigate = useNavigate();

    const [userData, setUserData] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState<RegisterErrors>({});
    const [apiError, setApiError] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordRepeat, setShowPasswordRepeat] = useState(false);

    //Si ya hay sesión, volvemos al catálogo.
    if (user) {
        return <Navigate to="/cases" replace />;
    }

    //Actualizamos y validamos el formulario.
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        const updatedForm = { ...userData, [name]: value };

        setUserData(updatedForm);

        const validation = validateRegisterForm(updatedForm);

        setErrors(prev => ({ ...prev, [name]: validation[name as keyof RegisterBody] }));

        setApiError("");
    }

    //Validamos y enviamos el formulario.
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setApiError("");

        if (isSending || isLoading) return;

        const formErrors = validateRegisterForm(userData);
        setErrors(formErrors);

        if (hasErrors(formErrors)) return;

        setIsSending(true);

        try {
            await register(userData);
            navigate("/login", { state: { registered: true }, replace: true });
        } catch (error) {
            setApiError(error instanceof Error ? error.message : "Error al registrar el usuario");
        } finally {
            setIsSending(false);
        }
    }

    return (
        <section className={styles.register}>
            <div className={styles.register__panel}>

                <header className={styles.register__header}>
                    <UserPlus className={styles.register__headerIcon} />
                    <span className={styles.register__label}>NUEVO INVESTIGADOR</span>
                    <h1>Crear cuenta</h1>
                    <p>Regístrate para acceder a las investigaciones clasificadas de BLACKBOX.</p>
                </header>

                <form className={styles.register__form} onSubmit={handleSubmit} noValidate>

                    {/* Nombre de usuario */}
                    <label className={styles.register__field}>
                        Nombre de usuario
                        <div className={styles.register__inputWrapper}>
                            <User size={20} />
                            <input
                                type="text"
                                name="username"
                                placeholder="Tu nombre de investigador"
                                autoComplete="username"
                                value={userData.username}
                                onChange={handleChange}
                                aria-invalid={!!errors.username}
                                disabled={isSending}
                            />
                        </div>
                        {errors.username && <span className={styles.register__fieldError}>{errors.username}</span>}
                    </label>

                    {/* Email */}
                    <label className={styles.register__field}>
                        Correo electrónico
                        <div className={styles.register__inputWrapper}>
                            <Mail size={20} />
                            <input
                                type="email"
                                name="email"
                                placeholder="usuario@email.com"
                                autoComplete="email"
                                value={userData.email}
                                onChange={handleChange}
                                aria-invalid={!!errors.email}
                                disabled={isSending}
                            />
                        </div>
                        {errors.email && <span className={styles.register__fieldError}>{errors.email}</span>}
                    </label>

                    {/* Contraseña */}
                    <div className={styles.register__field}>
                        <label htmlFor="password">Contraseña</label>
                        <div className={styles.register__inputWrapper}>
                            <Lock size={20} />
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Introduce tu contraseña"
                                autoComplete="new-password"
                                value={userData.password}
                                onChange={handleChange}
                                aria-invalid={!!errors.password}
                                disabled={isSending}
                            />
                            <button
                                type="button"
                                className={styles.register__toggle}
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        {errors.password ? (
                            <span className={styles.register__fieldError}>{errors.password}</span>
                        ) : (
                            <small className={styles.register__hint}>
                                Mínimo 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.
                            </small>
                        )}
                    </div>

                    {/* Confirmación de contraseña */}
                    <div className={styles.register__field}>
                        <label htmlFor="passwordRepeat">Confirmar contraseña</label>
                        <div className={styles.register__inputWrapper}>
                            <Lock size={20} />
                            <input
                                id="passwordRepeat"
                                type={showPasswordRepeat ? "text" : "password"}
                                name="passwordRepeat"
                                placeholder="Repite tu contraseña"
                                autoComplete="new-password"
                                value={userData.passwordRepeat}
                                onChange={handleChange}
                                aria-invalid={!!errors.passwordRepeat}
                                disabled={isSending}
                            />
                            <button
                                type="button"
                                className={styles.register__toggle}
                                onClick={() => setShowPasswordRepeat(!showPasswordRepeat)}
                                aria-label={showPasswordRepeat ? "Ocultar contraseña" : "Mostrar contraseña"}
                            >
                                {showPasswordRepeat ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        {errors.passwordRepeat && <span className={styles.register__fieldError}>{errors.passwordRepeat}</span>}
                    </div>

                    {apiError && (
                        <div className={styles.register__serverError} role="alert">
                            <AlertCircle size={20} />
                            <span>{apiError}</span>
                        </div>
                    )}

                    <button className={styles.register__submit} disabled={isSending || isLoading}>
                        <UserPlus size={20} />
                        {isSending ? "Creando cuenta..." : "Crear cuenta"}
                    </button>

                </form>

                <div className={styles.register__footer}>
                    <span>¿Ya tienes una cuenta?</span>
                    <Link to="/login">Iniciar sesión</Link>
                </div>

            </div>
        </section>
    );
}

export default Register;