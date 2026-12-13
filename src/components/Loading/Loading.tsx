import { LoaderCircle } from "lucide-react";
import styles from "./Loading.module.css";


interface LoadingProps {
    message?: string;
}


export default function Loading({ message = "Cargando información..."}: LoadingProps) {

    return (

        <div className={styles.loading} role="status">

            <LoaderCircle
                className={styles.loading__icon}
                aria-hidden="true"
            />

            <p className={styles.loading__message}>{message}</p>

        </div>

    );
}