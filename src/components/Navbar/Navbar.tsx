import { NavLink } from "react-router";
import styles from "./Navbar.module.css";


const navLinks = [
    { path: "/", label: "Inicio" },
    { path: "/cases", label: "Casos" },
    { path: "/ranking", label: "Ranking" },
    { path: "/login", label: "Acceso" }
];



function Navbar() {
    return (
        <header className={styles.navbar}>
            <NavLink to="/" className={styles.navbar__brand}> BLACKBOX </NavLink>

            <nav className={styles.navbar__nav}>
                <ul className={styles.navbar__list}>
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <NavLink
                                to={link.path}
                                className={({ isActive }) => isActive
                                    ? `${styles.navbar__link} ${styles["navbar__link--active"]}`
                                    : styles.navbar__link}
                            >
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;