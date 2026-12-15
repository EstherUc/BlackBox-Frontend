import type { LucideIcon } from "lucide-react";
import styles from "./SectionHeader.module.css";



interface SectionHeaderProps {
    label?: string;
    title: string;
    description?: string;
    level?: "h1" | "h2";
    variant?: "centered" | "left";
    icon?: LucideIcon;
}


export default function SectionHeader({
    label,
    title,
    description,
    level = "h2",
    variant = "centered",
    icon: Icon
}: SectionHeaderProps) {

    const Heading = level;


    

    return (
        <header
            className={`${styles.sectionHeader} ${styles[`sectionHeader_${variant}`]}`}
        >

            {Icon && (
                <Icon
                    className={styles.sectionHeader__icon}
                    aria-hidden="true"
                />
            )}

            <div className={styles.sectionHeader__content}>

                {label && (
                    <span className={styles.sectionHeader__label}>
                        {label}
                    </span>
                )}

                <Heading className={styles.sectionHeader__title}>
                    {title}
                </Heading>

                {description && (
                    <p className={styles.sectionHeader__description}>
                        {description}
                    </p>
                )}

            </div>

        </header>
    );


}