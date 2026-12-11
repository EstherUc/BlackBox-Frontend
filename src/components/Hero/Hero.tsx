import { Link } from "react-router";
import { FolderOpen, Trophy, ArrowRight } from "lucide-react";
import logo from "../../assets/images/logo.png";
import styles from "./Hero.module.css";

function Hero() {
    return (
        <section className={styles.hero}>

            <div className={styles.hero__container}>

                <div className={styles.hero__content}>

                    <img
                        src={logo}
                        alt="Imagen logo BlackBox"
                        className={styles.hero__logo}
                    />

                    <h1 className={styles.hero__title}>
                        BLACK<span>BOX</span>
                    </h1>

                    <p className={styles.hero__subtitle}>
                        Sistema de investigaciones clasificadas
                    </p>

                    <div className={styles.hero__separator} />

                    <p className={styles.hero__slogan}>
                        Nada desaparece del todo.
                        <span className={styles.hero__highlight}>
                            Toda verdad deja un rastro.
                        </span>
                    </p>

                    <p className={styles.hero__description}>
                        Archivos ocultos. Señales inexplicables.
                        Identidades desconocidas.
                        Seis investigaciones esperando ser resueltas.
                    </p>

                    <div className={styles.hero__actions}>

                        <Link to="/cases" className={styles.hero__primary}>
                            <FolderOpen size={22} aria-hidden="true" />
                            Explorar casos
                            <ArrowRight size={20} aria-hidden="true" />
                        </Link>

                        <Link to="/ranking" className={styles.hero__secondary}>
                            <Trophy size={22} aria-hidden="true" />
                            Ver ranking
                        </Link>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;