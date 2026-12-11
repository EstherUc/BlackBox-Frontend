import styles from "./Footer.module.css";


function Footer() {
    return (
        <footer className={styles.footer}>
            <p>BLACKBOX · Sistema de investigaciones clasificadas</p>
            <p>© {new Date().getFullYear()} BLACKBOX</p>
        </footer>
    );
}

export default Footer;