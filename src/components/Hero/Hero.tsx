import styles from "./Hero.module.css";

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <h1>Спортивный комплекс с бассейном</h1>

          <p>
            Плавание для детей и взрослых.
            Групповые и индивидуальные занятия.
          </p>

          <button>Записаться</button>
        </div>
      </div>
    </section>
  );
};