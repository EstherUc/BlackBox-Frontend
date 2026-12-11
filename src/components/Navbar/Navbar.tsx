import { Link, NavLink } from "react-router";
import { House, Folder, Trophy, UserRound } from "lucide-react";
import logo from "../../assets/images/logo_blackbox.png";
import styles from "./Navbar.module.css";

const navLinks = [
    { path: "/", label: "Inicio", icon: House },
    { path: "/cases", label: "Casos", icon: Folder },
    { path: "/ranking", label: "Ranking", icon: Trophy },
    { path: "/login", label: "Acceso", icon: UserRound, variant: "access" } //variant permite aplicar estilos específicos a un enlace sin depender de su ruta
];

function Navbar() {

    return (
        <header className={styles.navbar}>

            <div className={styles.navbar__container}>

                <Link to="/" className={styles.navbar__brand}>
                    <img className={styles.navbar__img} src={logo} alt="BLACKBOX — Inicio" width={300} height={57} />
                </Link>

                <nav
                    className={styles.navbar__nav}
                    aria-label="Navegación principal"
                >
                    <ul className={styles.navbar__list}>
                        {navLinks.map(({ path, label, icon: Icon, variant }) => (
                            <li key={path}>
                                <NavLink
                                    to={path}
                                    className={({ isActive }) =>
                                        `${styles.navbar__link} ${
                                            variant === "access"
                                                ? styles["navbar__link--access"]
                                                : ""
                                        } ${
                                            isActive
                                                ? styles["navbar__link--active"]
                                                : ""
                                        }`
                                    }
                                >
                                    <Icon size={20} aria-hidden="true" />
                                    <span>{label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

            </div>

        </header>
    );
}

export default Navbar;