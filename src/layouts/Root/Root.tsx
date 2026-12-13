import { Outlet, useNavigation } from "react-router";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Loading from "../../components/Loading/Loading";

import styles from "./Root.module.css";

function Root() {

    //consultamos el estado de la navegación.
    const navigation = useNavigation();
    
    const isLoading = navigation.state === "loading";


    return (
        <div className={styles.root}>
            <Navbar />

            <main className={styles.root__main}>
                {isLoading ? (
                    <Loading message="Recuperando información..." />
                ) : (
                    <Outlet />
                )}
            </main>

            <Footer />
        </div>
    );
}

export default Root;