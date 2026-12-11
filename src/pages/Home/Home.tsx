import styles from "./Home.module.css";



function Home() {
    return (
        <section className={styles.home}>
            <h1>BLACKBOX</h1>
            <p>Sistema de investigaciones clasificadas</p>

            <p>Nada desaparece del todo.</p>
            <p>Toda verdad deja un rastro.</p>
        </section>
    );
}

export default Home;