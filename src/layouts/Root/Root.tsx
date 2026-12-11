import { Outlet } from "react-router";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./Root.module.css";

function Root() {
    return (
        <div className={styles.root}>
            <Navbar />

            <main className={styles.root__main}>
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default Root;