
import styles from "./TrainerModal.module.css";
import type { Trainer } from "../../types/trainer";

type Props = {
    trainer: Trainer | null;
    onClose: () => void;
};

export const TrainerModal = ({ trainer, onClose }: Props) => {
    if (!trainer) return null;

    return (
        <div
            className={styles.overlay}
            onClick={onClose}
        >
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="trainer-name"
            >
                <button
                    className={styles.close}
                    onClick={onClose}
                    aria-label="Закрыть окно"
                    type="button"
                >
                    ✕
                </button>

                <img
                    src={trainer.image}
                    alt={trainer.name}
                    className={styles.image}
                />

                <div className={styles.info}>
                    <h2 id="trainer-name">{trainer.name}</h2>
                    <h3>{trainer.position}</h3>
                    <p>{trainer.fullDescription}</p>
                </div>
            </div>
        </div>
    );
};
