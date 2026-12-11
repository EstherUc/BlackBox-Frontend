import styles from "./Footer.module.css";


function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footer__container}>
                <p>BLACKBOX · Sistema de investigaciones clasificadas</p>
                <p>© {new Date().getFullYear()} BLACKBOX</p>
            </div>
        </footer>
    );

}

export default Footer;