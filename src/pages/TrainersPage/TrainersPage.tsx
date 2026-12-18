import { useState } from "react";
import { Header } from "../../components/Header/Header";
import { Footer } from "../../components/Footer/Footer";

import { TrainerCard } from "../../components/TrainerCard/TrainerCard";

import { trainers } from "../../assets/data/trainers";

import styles from "./TrainersPage.module.css";
import { TrainerModal } from "../../components/TrainerModal/TrainerModal";
import type { Trainer } from "../../types/trainer";
import { useNavigate } from "react-router-dom";

export const TrainersPage = () => {

    const [selectedTrainer, setSelectedTrainer] =
    useState<Trainer | null>(null);
    const navigate = useNavigate();

    return (

        <>
            <Header />

            <main className={styles.page}>

                <h1>Тренерский состав</h1>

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

            <button className={styles.backButton}
            onClick={() => navigate("/")}>
            <span>←</span>
            На главную
            </button>

        </>
        
    );
};