import styles from "./Footer.module.css";

export const Footer = () => {
  return (
    <footer id="contacts" className={styles.footer}>
      <div className={styles.container}>
        <div>
          <h3>Фитнес - стар</h3>
          <p>спортивный комплекс с бассейном.</p>
        </div>

        <div>
          <h4>Контакты</h4>
          <p>г. Балашиха</p>
          <p>+7 (999) 123-45-67</p>
          <p>info@aquasport.ru</p>
        </div>

        <div>
          <h4>Режим работы</h4>
          <p>Пн–Пт: 07:00–22:00</p>
          <p>Сб–Вс: 08:00–21:00</p>
        </div>
      </div>

      <div className={styles.bottom}>
        c-savvy ❤️‍🩹
      </div>
    </footer>
  );
};