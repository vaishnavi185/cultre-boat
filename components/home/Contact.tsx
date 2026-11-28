import ContactLetter from "./ContactLetter";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="contact-title">Let’s start with <em>a letter.</em></h2>
          <p>Tell us a little about yourself and what you’re working on.</p>
        </div>
        <div className={styles.envelope}>
          <ContactLetter />
        </div>
      </div>
    </section>
  );
}
