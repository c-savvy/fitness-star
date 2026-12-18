import styles from "./TrainerCard.module.css";
import type { Trainer } from "../../types/trainer";

type Props = {
    trainer: Trainer;
    onClick: () => void;
};

export const TrainerCard = ({ trainer, onClick }: Props) => {
    const badgeClass = {
        "Аква": styles.aqua,
        "Тренажерный зал": styles.gym,
        "Массаж": styles.massage,
    }[trainer.position];

    return (
        <article className={styles.card} onClick={onClick}>
            <img
                src={trainer.image}
                alt={trainer.name}
                className={styles.image}
            />

            <div className={styles.content}>
                <span className={`${styles.positionBadge} ${badgeClass}`}>
                    {trainer.position}
                </span>

                <h3>{trainer.name}</h3>

                <p className={styles.description}>
                    {trainer.shortDescription}
                </p>
            </div>
        </article>
    );
};