import { useEffect, useRef } from "react";

import styles from "./Footer.module.css";

export const Footer = () => {

const mapRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const script = document.createElement("script");

  script.src =
    "https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A0d47b1af1259b560d98f364a6ac252d91389919d8ce98f959ae4099bbae87f63&width=100%25&height=360&lang=ru_RU&scroll=true";

  script.async = true;

  mapRef.current?.appendChild(script);

  return () => {
    mapRef.current?.replaceChildren();
  };
    }, []);

  return (
    <footer id="contacts" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h3>Фитнес Стар</h3>
          <p>Спортивный комплекс с бассейном.</p>
        </div>

        <div className={styles.contacts}>
          <h4>Контакты</h4>
          <p>Московская область, г. Балашиха, проспект Ленина, 40</p>
          <a href="tel:+79167797491">+7 916 779 74 91</a>
          <a href="mailto:fitnesstarfitnes@yandex.ru">
            fitnesstarfitnes@yandex.ru
          </a>
        </div>

        <div className={styles.info}>
          <h4>Информация</h4>
          <a href="/schedule">Расписание</a>
          <a href="/trainers">Тренеры</a>
          <a href="/#contacts">Контакты</a>

          <h4>Режим работы</h4>
          <p>Пн–Пт: 07:00–22:00</p>
          <p>Сб–Вс: 08:00–21:00</p>
        </div>

        <div className={styles.map} ref={mapRef} />
      </div>

      <div className={styles.bottom}>
        <p>© 2026 Фитнес Стар</p>
        <p>сделано c-savvy</p>
        <div>
          <a
            href={`${import.meta.env.BASE_URL}documents/ПРАВИЛА КЛУБА.pdf`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Правила клуба
          </a>

          <a
            href={`${import.meta.env.BASE_URL}documents/ДОГОВОР.pdf`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Публичная оферта
          </a>
        </div>
      </div>
    </footer>
  );
};
