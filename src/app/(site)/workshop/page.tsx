import styles from "./workshop.module.css";

const details = [
  {
    heading: "The Idea",
    body: "I wanted to build a habit of discovering something interesting every day — especially around product psychology, UX, human behaviour, and space.",
  },
  {
    heading: "The Solution",
    body: "A minimal, poppy home-screen widget that surfaces one interesting article at a time, making curiosity impossible to miss.",
  },
  {
    heading: "Built with",
    body: "Figma + VS Code + Android Studio + Codex + ChatGPT",
  },
];

export default function WorkshopPage() {
  return (
    <section className={styles.page} aria-label="Daily Scout project">
      <div className={styles.showcase}>
        <div className={styles.phone}>
          <video
            className={styles.video}
            src="/videos/daily-scout.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Daily Scout Android widget"
          />
        </div>

        <article className={styles.explainer}>
          <header className={styles.intro}>
            <h1>Daily Scout</h1>
            <p>A tiny Android widget built to help me read more and get distracted less.</p>
          </header>

          <div className={styles.sections}>
            {details.map(({ heading, body }) => (
              <section className={styles.detail} key={heading}>
                <h2>{heading}</h2>
                <p>{body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
