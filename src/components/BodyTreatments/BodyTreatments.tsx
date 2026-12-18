import styles from "./BodyTreatments.module.css";

export const BodyTreatments = () => {
    return (
        <section
            id="body_treatments"
            className={styles.body_treatments}
        >
            <h2>Восстановление и релаксация</h2>

            <div className={styles.columns}>

                <div className={styles.block}>
                    <h3>Массаж</h3>

                    <ul>
                        <li>Классический массаж</li>
                        <li>Спортивный массаж</li>
                        <li>Расслабляющий массаж</li>
                        <li>Лимфодренажный массаж</li>
                        <li>Антицеллюлитный массаж</li>
                        <li>Массаж спины и шейно-воротниковой зоны</li>
                    </ul>
                </div>

                <div className={styles.block}>
                    <h3>SPA-программы</h3>

                    <ul>
                        <li>Стоун-терапия</li>
                        <li>Пилинг + обертывание + массаж</li>
                        <li>Талассотерапия (обертывание водорослями)</li>
                        <li>Пилинг + массаж + сауна</li>
                        <li>Пилинг + обертывание + массаж + сауна</li>
                    </ul>
                </div>

            </div>
        </section>
    );
};