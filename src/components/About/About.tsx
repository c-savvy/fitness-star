import styles from "./About.module.css";

export const About = () => {
  return (
    <section className={styles.about} id="about">
      <div className={styles.content}>
        <span className={styles.eyebrow}>О НАС</span>

        <h2>
          ДВИГАЙСЯ К СВОЕЙ ЦЕЛИ.
          <br />
          НА СВОИХ УСЛОВИЯХ.
        </h2>

        <p className={styles.description}>
          Мы не продаём абонементы, а даём возможность
          выбирать, как и когда двигаться к своей цели!
        </p>
      </div>
      <div className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.number}>01</span>
          <div>
            <h3>Два бассейна</h3>
            <p>Большой бассейн — 25 метров и 5 дорожек. Отдельный бассейн для детей.</p>
          </div>
        </div>

        <div className={styles.feature}>
          <span className={styles.number}>02</span>
          <div>
            <h3>Финская сауна</h3>
            <p>Место для отдыха и восстановления после тренировок.</p>
          </div>
        </div>

        <div className={styles.feature}>
          <span className={styles.number}>03</span>
          <div>
            <h3>Тренажёрный зал</h3>
            <p>Пространство для самостоятельных занятий и работы над собой.</p>
          </div>
        </div>

        <div className={styles.feature}>
          <span className={styles.number}>04</span>
          <div>
            <h3>20+ групповых направлений</h3>
            <p>Разнообразные занятия доступны по Клубной карте.</p>
          </div>
        </div>
      </div>
    </section>
  );
};