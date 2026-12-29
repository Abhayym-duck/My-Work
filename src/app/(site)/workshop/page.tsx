import Image from "next/image";
import CallMadeIcon from "@mui/icons-material/CallMade";
import styles from "./workshop.module.css";

const walherbDetails = [
  "Walherb started as a personal exploration into what it would take to design and build a complete e-commerce experience from scratch. I began with a few key screens and an existing design system, then gradually expanded the idea into a full shopping journey — from browsing and product discovery to product details, cart, checkout, and order flows.",
  "I wanted to take the project beyond Figma and see how far I could push the product myself. Using Claude as a development partner, I turned the designs into a functional e-commerce app, building out real interactions, states, and responsive experiences along the way. It became an opportunity to explore the intersection of product design, development, and AI-assisted building.",
];
const scoutDetails = [
  ["The Idea", "I wanted to build a habit of discovering something interesting every day — especially around product psychology, UX, human behaviour, and space."],
  ["The Solution", "A minimal, poppy home-screen widget that surfaces one interesting article at a time, making curiosity impossible to miss."],
  ["Built with", "Figma + VS Code + Android Studio + Codex + ChatGPT"],
];

export default function WorkshopPage() {
  return <main className={styles.page} aria-label="Workshop projects"><div className={styles.projects}>
    <section className={styles.showcase} aria-labelledby="walherb-title">
      <div className={`${styles.media} ${styles.walherbMedia}`}><Image className={styles.image} src="/images/projects/redfox-courier/USE%20THIS%20walherb.png" alt="Walherb e-commerce app shown on a phone held in two hands" fill priority sizes="(max-width: 760px) 100vw, 55vw" /></div>
      <article className={styles.explainer}><p className={styles.eyebrow}>E-COMMERCE · SIDE PROJECT</p><h1 id="walherb-title">Walherb: Designing &amp; Building a Full-Fledged E-commerce App</h1><p className={styles.lede}>Designed and built from the ground up.</p><div className={styles.copy}>{walherbDetails.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><a className={styles.button} href="https://walherb.vercel.app/" target="_blank" rel="noreferrer">View Walherb <CallMadeIcon aria-hidden="true" /></a></article>
    </section>
    <section className={styles.showcase} aria-labelledby="scout-title">
      <div className={`${styles.media} ${styles.phone}`}><video className={styles.video} src="/videos/demo.mp4" autoPlay muted loop playsInline aria-label="Daily Scout Android widget" /></div>
      <article className={styles.explainer}><p className={styles.eyebrow}>ANDROID · SIDE PROJECT</p><h2 id="scout-title">Daily Scout</h2><p className={styles.lede}>A tiny Android widget built to help me read more and get distracted less.</p><div className={styles.copy}>{scoutDetails.map(([heading, body]) => <section className={styles.detail} key={heading}><h3>{heading}</h3><p>{body}</p></section>)}</div></article>
    </section>
  </div></main>;
}
