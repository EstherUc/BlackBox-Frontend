import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { House, Folder, Trophy, UserRound, LogOut } from "lucide-react";
import { useUser } from "../../context/UserContext";
import logo from "../../assets/images/logo_blackbox.png";
import styles from "./Navbar.module.css";


const navLinks = [
    { path: "/", label: "Inicio", icon: House },
    { path: "/cases", label: "Casos", icon: Folder },
    { path: "/ranking", label: "Ranking", icon: Trophy }
];


function Navbar() {

    const { user, logout, isLoading } = useUser();
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [isSending, setIsSending] = useState(false);

    //Cerramos la sesión y volvemos al inicio.
    async function handleLogout() {
        setError("");
        setIsSending(true);

        try {
            await logout();
            navigate("/", { replace: true });
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error al cerrar sesión");
        } finally {
            setIsSending(false);
        }
    }

    return (
        <header className={styles.navbar}>

            <div className={styles.navbar__container}>

                <Link to="/" className={styles.navbar__brand}>
                    <img className={styles.navbar__img} src={logo} alt="BLACKBOX — Inicio" width={300} height={57} />
                </Link>

                <nav className={styles.navbar__nav} aria-label="Navegación principal">

                    <ul className={styles.navbar__list}>

                        {navLinks.map(({ path, label, icon: Icon }) => (
                            <li key={path}>
                                <NavLink
                                    to={path}
                                    className={({ isActive }) =>
                                        `${styles.navbar__link} ${isActive ? styles["navbar__link--active"] : ""}`
                                    }
                                >
                                    <Icon size={20} aria-hidden="true" />
                                    <span>{label}</span>
                                </NavLink>
                            </li>
                        ))}

                        {/* ACCESO Y SESIÓN DEL USUARIO */}

                        <li>
                            {isLoading ? (
                                <span className={styles.navbar__link}>
                                    Cargando...
                                </span>
                            ) : user ? (
                                <div className={styles.navbar__account}>

                                    <span className={styles.navbar__username}>
                                        <UserRound size={20} />
                                        {user.username}
                                    </span>

                                    <button
                                        type="button"
                                        className={`${styles.navbar__link} ${styles.navbar__logout}`}
                                        onClick={handleLogout}
                                        disabled={isSending}
                                    >
                                        <LogOut size={20} aria-hidden="true" />
                                        <span>{isSending ? "Saliendo..." : "Salir"}</span>
                                    </button>

                                </div>
                            ) : (
                                <NavLink
                                    to="/login"
                                    className={({ isActive }) =>
                                        `${styles.navbar__link} ${styles["navbar__link--access"]} ${isActive ? styles["navbar__link--active"] : ""}`
                                    }
                                >
                                    <UserRound size={20} aria-hidden="true" />
                                    <span>Acceso</span>
                                </NavLink>
                            )}
                        </li>

                    </ul>

                </nav>

            </div>

            {error && (
                <p className={styles.navbar__error} role="alert">
                    {error}
                </p>
            )}

        </header>
    );
}

export default Navbar;