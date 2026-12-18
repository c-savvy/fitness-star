import styles from "./Hero.module.css";

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            БАССЕЙН · ФИТНЕС · ГРУППОВЫЕ ЗАНЯТИЯ
          </span>

          <h1>
            МЕСТО ДЛЯ
            <br />
            ТВОЕГО
            <br />
            ДВИЖЕНИЯ.
          </h1>

          <p>
            Плавание, фитнес и активный отдых
            для детей и взрослых.
          </p>

          <button onClick={() => {
              document.getElementById("cta")?.scrollIntoView({
                  behavior: "smooth",
              });}}>
              Оставить заявку или задать вопрос
          </button>
        </div>
      </div>
    </section>
  );
};