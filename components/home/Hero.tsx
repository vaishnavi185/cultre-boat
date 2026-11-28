import FilmReel from "./FilmReel";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.content}>
        <FilmReel direction="up" />
        <div className={styles.copy}>
          <p className={styles.eyebrow}>A creative &amp; cultural communications house</p>
          <h1 id="hero-title"><span>C</span>ultre Boat</h1>
          <p className={styles.tagline}>stories that set culture in motion.</p>
          <p className={styles.description}>Everybody loves a good story, and we love to build them. From Green Park, New Delhi, we partner with conscious brands across lifestyle, design, and hospitality.</p>
        </div>
        <FilmReel direction="down" />
      </div>
    </section>
  );
}
