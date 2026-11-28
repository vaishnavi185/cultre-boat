import styles from "./Contact.module.css";

export default function ContactLetter() {
  return (
    <div className={styles.letter}>
      <div className={styles.letterHeader}>
        <p>Dear Cultre Boat,</p>
        <span className={styles.stamp} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="m14 2 11 11-11 11L3 13 14 2Zm-6 6 12 10m0-10L8 18M2 26h24" />
          </svg>
        </span>
      </div>
      <div className={styles.fields}>
        <label>Your name<input name="name" autoComplete="name" placeholder="Full name" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
      </div>
      <label>Your message<textarea name="message" rows={3} placeholder="I’m reaching out about…" /></label>
      <button type="button">Send letter <span aria-hidden="true">↗</span></button>
    </div>
  );
}
