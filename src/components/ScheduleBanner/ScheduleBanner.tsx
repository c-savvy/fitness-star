import { Link } from "react-router-dom";
import styles from "./ScheduleBanner.module.css";

export const ScheduleBanner = () => {
  return (
    <section className={styles.schedule} id="schedule">
      <div className={styles.container}>
        <span className={styles.eyebrow}>ПЛАНИРУЙ СВОИ ТРЕНИРОВКИ</span>

        <h2>
          ТВОЁ ВРЕМЯ.
          <br />
          ТВОЁ ДВИЖЕНИЕ.
        </h2>

        <p className={styles.description}>
          Выбирай подходящие занятия, знакомься с расписанием
          бассейна и групповых тренировок.
        </p>

        <Link to="/schedule" className={styles.link}>
          Смотреть расписание
          <span>↗</span>
        </Link>
      </div>
    </section>
  );
};