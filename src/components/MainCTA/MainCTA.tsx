
import { useState } from "react";
import type { SyntheticEvent } from "react";
import styles from "./MainCTA.module.css";

export const MainCTA = () => {
    const [phone, setPhone] = useState("");
    const [topic, setTopic] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (
    event: SyntheticEvent<HTMLFormElement>
) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    formData.append("access_key", "be70c4b8-4a87-483c-af20-332504727742");
    formData.append("subject", "Новая заявка с сайта Fitness-Star");

    try {
        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                body: formData,
            }
        );

        const data = await response.json();

        if (data.success) {
            setSubmitted(true);
        } else {
            alert("Не удалось отправить заявку. Попробуйте ещё раз.");
        }
    } catch (error) {
        alert("Ошибка соединения. Попробуйте ещё раз.");
    }
};

    return (
<section id="cta" className={styles.cta}>
<div className={styles.content}>
 
<span className={styles.eyebrow}>ЕСТЬ ВОПРОСЫ?</span>

<h2>Оставьте заявку</h2>

<p>
    Оставьте свой номер телефона, и мы свяжемся
    с вами, чтобы ответить на ваши вопросы.
</p>

<div className={styles.formArea}>
    {submitted ? (
        <div className={styles.success}>
            <span className={styles.successIcon}>✓</span>
            <h3>Заявка успешно отправлена!</h3>
            <p>Спасибо! Мы скоро свяжемся с вами.</p>
        </div>
    ) : (
        <form onSubmit={handleSubmit}>
            <div className={styles.field}>
                <label htmlFor="cta-phone">
                    Номер телефона
                    <span className={styles.required}>*</span>
                </label>

                <input
                    id="cta-phone"
                    type="tel"
                    name="phone"
                    placeholder="+7 (___) ___-__-__"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="cta-topic">
                    Тема вопроса
                    <span className={styles.optional}>Необязательно</span>
                </label>

                <input
                    id="cta-topic"
                    type="text"
                    name="topic"
                    placeholder="Например, стоимость клубной карты"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value)}
                />

                <span className={styles.hint}>
                    Можно оставить поле пустым — мы всё равно вам перезвоним.
                </span>
            </div>

            <button type="submit">Оставить заявку</button>
        </form>
    )}
</div>

                
            </div>
        </section>
    );
};
