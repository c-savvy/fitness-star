import type { Service } from "../../types/service";

import detbas from "../photos/detbas.jpg";
import herobas from "../photos/herobas.jpg";
import ganteli from "../photos/ganteli.jpg";
import zal1 from "../photos/zal1.jpg";
import kovriki from "../photos/kovriki.jpg";
import blini from "../photos/blini.jpg";
import dorozhki from "../photos/dorozhki.jpg";
import spa from "../photos/spa.jpg";

export const services: Service[] = [
  {
    id: 1,
    title: "Бассейн",
    description: "Бассейн",
    images: [herobas, detbas],
  },
  {
    id: 2,
    title: "Тренажерный зал",
    description: "Тренажерный зал",
    images: [zal1, blini, ganteli, kovriki, dorozhki],
  },
  {
    id: 3,
    title: "Спа-зона",
    description: "Спа-зона",
    images: [spa],
  },
  {
    id: 4,
    title: "Групповые тренировки",
    description: "Групповые тренировки",
    images: [herobas, detbas],
  },
];