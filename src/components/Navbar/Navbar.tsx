import { useState } from "react";
import { Link, NavLink } from "react-router";
import logo from "../../assets/images/logo_blackbox.png";
import styles from "./Navbar.module.css";

const navLinks = [
    { path: "/", label: "Inicio" },
    { path: "/cases", label: "Casos" },
    { path: "/ranking", label: "Ranking" },
    { path: "/login", label: "Acceso" }
];

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className={styles.navbar}>
            <div className={styles.navbar__container}>
                <Link to="/" className={styles.navbar__brand} onClick={() => setIsOpen(false)}>
                    <img className={styles.navbar__img} src={logo} alt="BLACKBOX — Inicio" width={300} height={57} />
                </Link>
                <button type="button" className={styles.navbar__toggle}
                    aria-controls="main-navigation" aria-expanded={isOpen}
                    aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                    onClick={() => setIsOpen(open => !open)}>
                    <span aria-hidden="true">{isOpen ? "×" : "☰"}</span>
                </button>
                <nav id="main-navigation" aria-label="Navegación principal"
                    className={`${styles.navbar__nav} ${isOpen ? styles["navbar__nav--open"] : ""}`}>
                    <ul className={styles.navbar__list}>
                        {navLinks.map(link => (
                            <li key={link.path}>
                                <NavLink to={link.path} onClick={() => setIsOpen(false)}
                                    className={({ isActive }) => isActive
                                        ? `${styles.navbar__link} ${styles["navbar__link--active"]}`
                                        : styles.navbar__link}>
                                    {link.label}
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