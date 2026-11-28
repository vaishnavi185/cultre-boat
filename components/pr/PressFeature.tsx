import Image from "next/image";
import styles from "./PressFeature.module.css";

export default function PressFeature() {
  return (
    <div className={styles.stack}>
      <article className={styles.card}>
        <header className={styles.header}>
          <div>
            <p>The Culture Dispatch</p>
            <h2>BuzzFeed India</h2>
          </div>
          <span>Editorial coverage</span>
        </header>
        <Image src="/pr/newspapers.jpg" alt="A stack of folded newspapers" width={1000} height={625} sizes="(max-width: 760px) 90vw, 42vw" />
        <h3>Reimagining the Indian bridal editorial</h3>
        <p className={styles.description}>Pernia’s Popup Shop’s shoot with Ileana D’Cruz challenged bridal stereotypes.</p>
      </article>
    </div>
  );
}
