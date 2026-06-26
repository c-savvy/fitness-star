import styles from "./About.module.css";

export const About = () => {
  return (
    <section className={styles.about}>
      <h2>Почему выбирают нас</h2>

      <div className={styles.grid}>
        <div className={styles.item}>
          <span>🏊</span>
          <h3>Современный бассейн</h3>
          <p>
            Комфортные условия для тренировок и свободного плавания.
          </p>
        </div>

        <div className={styles.item}>
          <span>👨‍🏫</span>
          <h3>Опытные тренеры</h3>
          <p>
            Индивидуальный подход к детям и взрослым любого уровня подготовки.
          </p>
        </div>

        <div className={styles.item}>
          <span>💧</span>
          <h3>Чистая вода</h3>
          <p>
            Современная система фильтрации и постоянный контроль качества.
          </p>
        </div>

        <div className={styles.item}>
          <span>📍</span>
          <h3>Удобное расположение</h3>
          <p>
            Легко добраться на автомобиле или общественном транспорте.
          </p>
        </div>
      </div>
    </section>
  );
};