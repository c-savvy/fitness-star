import { useState } from "react";
import { Header } from "../../components/Header/Header";
import { Footer } from "../../components/Footer/Footer";

import { TrainerCard } from "../../components/TrainerCard/TrainerCard";

import { trainers } from "../../assets/data/trainers";

import styles from "./TrainersPage.module.css";
import { TrainerModal } from "../../components/TrainerModal/TrainerModal";
import type { Trainer } from "../../types/trainer";

export const TrainersPage = () => {

    const [selectedTrainer, setSelectedTrainer] =
    useState<Trainer | null>(null);

    return (

        <>
            <Header />

            <main className={styles.page}>

                <h1>Наши тренеры</h1>

                <p className={styles.subtitle}>
                    Познакомьтесь с нашей профессиональной командой.
                </p>

                <div className={styles.grid}>

                    {trainers.map((trainer)=>(

                    <TrainerCard
                    key={trainer.id}
                    trainer={trainer}
                    onClick={() => setSelectedTrainer(trainer)}
                    />

                    ))}

                </div>

            </main>
            <TrainerModal
            trainer={selectedTrainer}
            onClose={() => setSelectedTrainer(null)}
            />

            <Footer />

        </>
        
    );
};