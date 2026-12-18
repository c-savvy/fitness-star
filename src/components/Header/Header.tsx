
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Header.module.css";

export const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const id = location.hash.slice(1);
      const element = document.getElementById(id);

      element?.scrollIntoView({ behavior: "smooth" });
    }

    setIsMenuOpen(false);
  }, [location.pathname, location.hash, location.key]);

  return (
    <header className={styles.header}>
      <div>
        <h2 className={styles.logo}>Фитнес Стар</h2>
      </div>

      <button
        className={styles.menuButton}
        type="button"
        aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? "✕" : "☰"}
      </button>

      <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}>
        <Link to="/#schedule" onClick={() => setIsMenuOpen(false)}>
          Расписание
        </Link>
        <Link to="/#services" onClick={() => setIsMenuOpen(false)}>
          Услуги
        </Link>
        <Link to="/#trainers" onClick={() => setIsMenuOpen(false)}>
          Тренеры
        </Link>
        <Link to="/#contacts" onClick={() => setIsMenuOpen(false)}>
          Контакты
        </Link>
      </nav>
    </header>
  );
};
