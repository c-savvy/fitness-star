import { Header } from "../../components/Header/Header";
import { Footer } from "../../components/Footer/Footer";
import { useNavigate } from "react-router-dom";

import styles from "./SchedulePage.module.css";
import { programs } from "../../assets/data/programs";

export const SchedulePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.eyebrow}>ПЛАНИРУЙ СВОИ ТРЕНИРОВКИ</span>
            <h1>РАСПИСАНИЕ</h1>
            <p>
              Актуальное расписание бассейна, групповых занятий и свободных
              дорожек.
            </p>
          </div>
        </section>

        <nav className={styles.navigation}>
          <div className={styles.container}>
            <a href="#aqua">Аква</a>
            <a href="#adults">Групповые занятия</a>
            <a href="#lanes">Свободные дорожки</a>
          </div>
        </nav>

        <div className={styles.container}>
          <section id="aqua" className={styles.scheduleSection}>
            <h2>Расписание аква</h2>

            <iframe src="https://docs.google.com/spreadsheets/d/e/2PACX-1vT7nVN1O-FrzKviE0kw0_RVbszZbj6asXpSMF3YpmaWHW6A83d33HCJ5OWXwKL8tsySIOCAtquPQJzn/pubhtml?gid=0&amp;single=true&amp;widget=true&amp;headers=false" title="Расписание аква взрослые"
              loading="lazy"></iframe>
            <iframe src="https://docs.google.com/spreadsheets/d/e/2PACX-1vT7nVN1O-FrzKviE0kw0_RVbszZbj6asXpSMF3YpmaWHW6A83d33HCJ5OWXwKL8tsySIOCAtquPQJzn/pubhtml?gid=1919350391&amp;single=true&amp;widget=true&amp;headers=false" title="Расписание аква дети"
              loading="lazy"></iframe>
          </section>

          <section id="adults" className={styles.scheduleSection}>
            <h2>Групповые занятия</h2>

                        <div className={styles.programInfo}>
              <div>
                <h3>Подробности и запись</h3>
                <p> Подробности на рецепции клуба или по номеру телефона:</p>
                <a href="tel:+79167797491">+7 916 779 74 91</a>
              </div>

              <div>
                <h3>Обратите внимание</h3>
                <p>
                  При опоздании на групповую тренировку более чем на 10 минут
                  тренер вправе отказать вам в посещении занятия.
                </p>
              </div>

              <div>
                <h3>Уровень подготовки</h3>
                <p>Выбирайте занятие согласно своему уровню подготовки.</p>
              </div>

              <div>
                <h3>Дополнительные условия</h3>
                <p>
                  Занятия, отмеченные символом ($), требуют доплаты к клубной
                  карте. Обязательна предварительная запись.
                </p>
              </div>
            </div>

            <iframe
              src="https://docs.google.com/spreadsheets/d/e/2PACX-1vT7nVN1O-FrzKviE0kw0_RVbszZbj6asXpSMF3YpmaWHW6A83d33HCJ5OWXwKL8tsySIOCAtquPQJzn/pubhtml?gid=429138922&amp;single=true&amp;widget=true&amp;headers=false"
              title="Расписание групповых занятий"
              loading="lazy"
            />

            <details className={styles.programDetails}>
              <summary>Подробнее о групповых программах</summary>

              <div className={styles.programTable}>
                {programs.map((program) => (
                  <div className={styles.programRow} key={program.id}>
                    <h3>{program.name}</h3>
                    <p>{program.description}</p>
                  </div>
                ))}
              </div>
            </details>
          </section>

          <section id="lanes" className={styles.scheduleSection}>
            <h2>Свободные дорожки</h2>

            <div className={styles.programInfo}>
              <div>
                <h3>Обратите внимание</h3>
                <p>Расписание составлено без учета персональных тренировок!</p>
              </div>
            </div>

            <iframe
              src="https://docs.google.com/spreadsheets/d/e/2PACX-1vT7nVN1O-FrzKviE0kw0_RVbszZbj6asXpSMF3YpmaWHW6A83d33HCJ5OWXwKL8tsySIOCAtquPQJzn/pubhtml?gid=1446923728&amp;single=true&amp;widget=true&amp;headers=false"
              title="Расписание свободных дорожек"
              loading="lazy"
            />

            
          </section>
        </div>
      </main>

      <Footer />

      <button className={styles.backButton}
        onClick={() => navigate("/")}>
        <span>←</span>
        На главную
      </button>

    </>

  );
};
