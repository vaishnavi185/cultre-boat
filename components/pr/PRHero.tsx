import PressFeature from "./PressFeature";
import styles from "./PRHero.module.css";
import sections from "./PRSections.module.css";

export default function PRHero() {
  return (
    <section className={styles.section} aria-labelledby="pr-title">
      <div className={styles.content}>
        <div className={styles.copy}>
          <span className={sections.eyebrow}>PR</span>
          <h1 id="pr-title">Get your brand into <em>the right conversations.</em></h1>
          <p>We connect brands with the right audiences through media relations, celebrity sourcing, and creator collaborations.</p>
          <a className={sections.button} href="#pr-work">View PR Work <span aria-hidden="true">↓</span></a>
        </div>
        <PressFeature />
      </div>
    </section>
  );
}
