import type { Service } from "../../types/service";
import { ImageCarousel } from "../ImageCarousel/ImageCarousel.tsx"

import styles from "./ServiceCard.module.css";

type Props = {
  service: Service;
};

export const ServiceCard = ({ service }: Props) => {
  return (
    <div className={styles.card}>
      <ImageCarousel images={service.images} />

      <div className={styles.content}>
        <h3>{service.title}</h3>

        <p>{service.description}</p>
      </div>
    </div>
  );
};