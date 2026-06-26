import { useState } from "react";
import styles from "./ImageCarousel.module.css";

type Props = {
  images: string[];
};

export const ImageCarousel = ({ images }: Props) => {
  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className={styles.carousel}>
      <img
        src={images[current]}
        alt=""
        className={styles.image}
      />

      <button
        className={`${styles.button} ${styles.left}`}
        onClick={previousImage}
      >
        ←
      </button>

      <button
        className={`${styles.button} ${styles.right}`}
        onClick={nextImage}
      >
        →
      </button>
    </div>
  );
};