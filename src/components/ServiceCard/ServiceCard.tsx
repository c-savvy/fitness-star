
import type { Service } from "../../types/service";

import styles from "./ServiceCard.module.css";

type Props = {
  service: Service;
};

export const ServiceCard = ({ service }: Props) => {
  return (
    <article className={styles.card}>
      <img
        src={service.images[0]}
        alt={service.title}
        className={styles.image}
      />

      <div className={styles.overlay}>
        <h3>{service.title}</h3>
      </div>
    </article>
  );
};
