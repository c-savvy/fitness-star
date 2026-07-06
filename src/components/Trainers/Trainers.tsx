import { useState } from "react";

import { trainers } from "../../assets/data/trainers";
import { TrainerCard } from "../TrainerCard/TrainerCard";

import { Link } from "react-router-dom";

import styles from "./Trainers.module.css";
import type { Trainer } from "../../types/trainer";
import { TrainerModal } from "../TrainerModal/TrainerModal";

export const Trainers = () => {

    const [selectedTrainer, setSelectedTrainer] =
        useState<Trainer | null>(null);

    return (
        <section
            id="trainers"
            className={styles.trainers}
        >

            <h2>Наши тренеры</h2>

            <div className={styles.grid}>

                {trainers.slice(0,3).map((trainer)=>(

                    <TrainerCard
                        key={trainer.id}
                        trainer={trainer}
                        onClick={() => setSelectedTrainer(trainer)}
                    />

                ))}

            </div>

            <Link
                className={styles.button}
                to="/trainers"
            >
                Все тренеры
            </Link>

            <TrainerModal
                trainer={selectedTrainer}
                onClose={() => setSelectedTrainer(null)}
            />

        </section>
    );
};