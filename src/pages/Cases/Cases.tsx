import { useLoaderData } from "react-router";
import type { LoaderFunctionArgs } from "react-router";
import { FolderOpen } from "lucide-react";
import { fetchCases } from "../../services/caseService";
import CaseCard from "../../components/CaseCard/CaseCard";
import SectionHeader from "../../components/SectionHeader/SectionHeader";

import styles from "./Cases.module.css";


//LOADER: recuperamos los casos antes de renderizar la página.
export async function casesLoader({ request }: LoaderFunctionArgs) {

    return await fetchCases(request.signal);

}


export default function Cases() {

    const cases = useLoaderData<typeof casesLoader>(); //recuperamos los datos devueltos por el loader


    return (

        <section className={styles.cases}>

            <div className={styles.cases__container}>

                <SectionHeader
                    title="Casos de investigación"
                    description="Explora las investigaciones disponibles. Inicia sesión para resolverlas."
                    level="h1"
                    variant="left"
                    icon={FolderOpen}
                />

                {cases.length === 0 ? (

                    <p className={styles.cases__message}>
                        No hay investigaciones disponibles.
                    </p>

                ) : (

                    <div className={styles.cases__grid}>

                        {cases.map(caseData => (
                            <CaseCard
                                key={caseData._id}
                                caseData={caseData}
                            />
                        ))}

                    </div>

                )}

            </div>

        </section>

    );


}