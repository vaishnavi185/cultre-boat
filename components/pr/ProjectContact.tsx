import Link from "next/link";
import styles from "./PRSections.module.css";

export default function ProjectContact() {
  return (
    <section className={`${styles.section} ${styles.contact}`} aria-labelledby="project-contact-title">
      <h2 id="project-contact-title">Planning a launch or campaign?</h2>
      <Link className={styles.button} href="/#contact">Start a Project <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
