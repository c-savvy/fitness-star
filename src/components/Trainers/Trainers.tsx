import { Link } from "react-router-dom";
import styles from "./Trainers.module.css";

const trainers = [
  {
    id: 1,
    name: "Убодубо Дубодубе",
    position: "Тренер по плаванию",
  },
  {
    id: 2,
    name: "Обу Удудубу Дубе",
    position: "Детский тренер",
  },
  {
    id: 3,
    name: "Угодубо Дубобобобу",
    position: "Персональный тренер",
  },
];

export const Trainers = () => {
  return (
    <section id="trainers" className={styles.trainers}>
      <h2>Наши тренеры</h2>

      <div className={styles.grid}>
        {trainers.map((trainer) => (
          <div key={trainer.id} className={styles.card}>
            <div className={styles.photo}></div>

            <h3>{trainer.name}</h3>

            <p>{trainer.position}</p>
          </div>
        ))}
      <Link className={styles.link} to="/trainers">
      Все тренеры
      </Link>
      </div>

    </section>
  );
};