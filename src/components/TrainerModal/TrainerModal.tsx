import styles from "./TrainerModal.module.css";

import type { Trainer } from "../../types/trainer";

type Props = {

    trainer: Trainer | null;

    onClose: () => void;

};

export const TrainerModal = ({
    trainer,
    onClose
}: Props) => {

    if (!trainer) return null;

    return (

        <div
            className={styles.overlay}
            onClick={onClose}
        >

            <div
                className={styles.modal}
                onClick={(e)=>e.stopPropagation()}
            >

                <button
                    className={styles.close}
                    onClick={onClose}
                >
                    ✕
                </button>

                <img
                    src={trainer.image}
                    alt={trainer.name}
                    className={styles.image}
                />

                <h2>{trainer.name}</h2>

                <h3>{trainer.position}</h3>

                <p>
                    {trainer.fullDescription}
                </p>

            </div>

        </div>

    );

};