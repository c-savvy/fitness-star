
import styles from "./Promo.module.css";

export const Promo = () => {
  return (
    <section className={styles.promotions} id="promotions">
      <div className={styles.container}>
        <span className={styles.eyebrow}>СПЕЦИАЛЬНЫЕ ПРЕДЛОЖЕНИЯ</span>

        <h2>БОЛЬШЕ ПРИЧИН НАЧАТЬ.</h2>

        <div className={styles.cards}>
          <article className={styles.card}>
            <span className={styles.cardLabel}>ПРИВЕДИ ДРУГА</span>
            <strong>+2 НЕДЕЛИ</strong>
            <p>К клубной карте в подарок за приведённого друга.</p>
          </article>

          <article className={styles.card}>
            <span className={styles.cardLabel}>ОБМЕНЯЙ КАРТУ</span>
            <strong>−20%</strong>
            <p>Скидка при обмене карты другого клуба на нашу.</p>
          </article>

          <article className={styles.card}>
            <span className={styles.cardLabel}>ОСТАВЬ ОТЗЫВ</span>
            <strong>−5%</strong>
            <p>Скидка на клубную карту за отзыв.</p>
          </article>
        </div>
      </div>
    </section>
  );
};
