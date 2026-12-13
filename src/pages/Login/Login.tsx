import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { LogIn, Mail, Lock, Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react";
import { useUser } from "../../context/UserContext";
import styles from "./Login.module.css";


interface LoginLocationState {
    from?: string;
    registered?: boolean;
}


function Login() {

    const { user, login, isLoading } = useUser();
    const navigate = useNavigate();
    const location = useLocation();

    const [credentials, setCredentials] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    //Recuperamos la ruta anterior y la confirmación del registro.
    const state = location.state as LoginLocationState | null;
    const from = state?.from ?? "/cases";
    const justRegistered = state?.registered;

    //Si ya hay sesión, no mostramos el formulario.
    if (user) {
        return <Navigate to={from} replace />;
    }

    //Actualizamos los campos del formulario.
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
        setError("");
    }

    //Enviamos las credenciales.
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        if (isSending || isLoading) return;

        if (!credentials.email.trim() || !credentials.password) {
            setError("Rellena el email y la contraseña");
            return;
        }

        setIsSending(true);

        try {
            await login(credentials);
            navigate(from, { replace: true });
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error al iniciar sesión");
        } finally {
            setIsSending(false);
        }
    }

    return (
        <section className={styles.login}>
            <div className={styles.login__panel}>

                <header className={styles.login__header}>
                    <Lock className={styles.login__headerIcon} />
                    <span className={styles.login__label}>ACCESO AUTORIZADO</span>
                    <h1>Iniciar sesión</h1>
                    <p>Identifícate para acceder a los casos clasificados de BLACKBOX.</p>
                </header>

                {justRegistered && (
                    <div className={styles.login__success} role="status">
                        <CheckCircle size={20} />
                        <span>Cuenta creada correctamente. Ya puedes iniciar sesión.</span>
                    </div>
                )}

                <form className={styles.login__form} onSubmit={handleSubmit} noValidate>

                    {/* Email */}
                    <div className={styles.login__field}>
                        <label htmlFor="email">Correo electrónico</label>
                        <div className={styles.login__inputWrapper}>
                            <Mail size={20} />
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="usuario@email.com"
                                autoComplete="email"
                                value={credentials.email}
                                onChange={handleChange}
                                disabled={isSending}
                            />
                        </div>
                    </div>

                    {/* Contraseña */}
                    <div className={styles.login__field}>
                        <label htmlFor="password">Contraseña</label>
                        <div className={styles.login__inputWrapper}>
                            <Lock size={20} />
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Introduce tu contraseña"
                                autoComplete="current-password"
                                value={credentials.password}
                                onChange={handleChange}
                                disabled={isSending}
                            />
                            <button
                                type="button"
                                className={styles.login__toggle}
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className={styles.login__serverError} role="alert">
                            <AlertCircle size={20} />
                            <span>{error}</span>
                        </div>
                    )}

                    <button className={styles.login__submit} disabled={isSending || isLoading}>
                        <LogIn size={20} />
                        {isSending ? "Entrando..." : "Iniciar sesión"}
                    </button>

                </form>

                <div className={styles.login__footer}>
                    <span>¿Todavía no tienes una cuenta?</span>
                    <Link to="/register">Registrarse</Link>
                </div>

            </div>
        </section>
    );
}

export default Login;