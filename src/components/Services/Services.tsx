import { services } from "../../assets/data/services.ts";
import { ServiceCard } from "../ServiceCard/ServiceCard.tsx"

import styles from "./Services.module.css";

export const Services = () => {
  return (
    <section id="services" className={styles.services}>
      <h2>Наши услуги</h2>

      <div className={styles.grid}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
          />
        ))}
      </div>
    </section>
  );
};