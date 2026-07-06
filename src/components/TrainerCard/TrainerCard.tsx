import styles from "./TrainerCard.module.css";

import type { Trainer } from "../../types/trainer";

type Props = {
    trainer: Trainer;
    onClick: () => void;
};

export const TrainerCard = ({ trainer, onClick }: Props) => {
    return (
        <article className={styles.card} onClick={onClick}>

            <img
                src={trainer.image}
                alt={trainer.name}
                className={styles.image}
            />

            <div className={styles.content}>

                <h3>{trainer.name}</h3>

                <p className={styles.position}>
                    {trainer.position}
                </p>

                <p className={styles.description}>
                    {trainer.shortDescription}
                </p>

            </div>

        </article>
    );
};