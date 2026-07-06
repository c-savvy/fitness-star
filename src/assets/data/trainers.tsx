import type { Trainer } from "../../types/trainer";

import trainer1 from "../photos/trainer_solomatina.jpg";
import trainer2 from "../photos/trainer_travkin.jpg";
import trainer3 from "../photos/trainer_voitsekhovsky.jpg";
import trainer4 from "../photos/trainer_koverzina.jpg";
import trainer5 from "../photos/trainer_sokolova.jpg";

export const trainers: Trainer[] = [
  {
    id: 1,
    name: "Соломатина Евгения",
    position: "Тренер тренажерного зала",
    shortDescription: "shortDescription",
    fullDescription: (
      <>
        <h3>Достижения в области спорта:</h3>
        <p>Многократная участница и призерка чемпионатов по пауерлифтингу, КМС по пауерлифтингу, МС по жиму лежа, чемпионка московской области по пауерлифтингу.</p>
        <h3>Специализация:</h3>
        <ul>
          <li>Набор мышечной массы</li>
          <li>Снижение массы тела засчет жирового компонента</li>
          <li>Улучшение состава тела</li>
          <li>Гармоничное, сбалансированное развитие всех мышечных групп</li>
          <li>Увеличение гибкости</li>
          <li>Разработка индивидуальных планов тренировок и питания под разные цели</li>
        </ul>

        <h3>Стаж работы: c 2018 года.</h3>

        <p>Стаж собственных тренировок более 15 лет.</p>
      </>
    ),
          image: trainer1,
  },

  {
    id: 2,
    name: "Иван Иванов",
    position: "Детский тренер",
    shortDescription:
      "",
    fullDescription: "fullDescription",
    image: trainer2,
  },

  {
    id: 3,
    name: "Иван Иванов",
    position: "Персональный тренер",
    shortDescription:
      "Помогает подготовиться к соревнованиям и улучшить технику плавания.",
    fullDescription: "fullDescription",
    image: trainer3,
  },

    {
    id: 4,
    name: "Иван Иванов",
    position: "Персональный тренер",
    shortDescription:
      "Помогает подготовиться к соревнованиям и улучшить технику плавания.",
    fullDescription: "fullDescription",
    image: trainer4,
  },

      {
    id: 5,
    name: "Иван Иванов",
    position: "Персональный тренер",
    shortDescription:
      "Помогает подготовиться к соревнованиям и улучшить технику плавания.",
    fullDescription: "fullDescription",
    image: trainer5,
  },
  
];
