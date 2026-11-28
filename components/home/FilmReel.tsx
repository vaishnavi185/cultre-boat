import Image from "next/image";
import styles from "./FilmReel.module.css";

const frames = [
  { file: "/pr/stylist-one.webp", label: "01 • Identity" },
  { file: "/pr/stylist-two.webp", label: "02 • Direction" },
];

export default function FilmReel({ direction }: { direction: "up" | "down" }) {
  const sequence = direction === "up" ? frames : [...frames].reverse();

  return (
    <div className={styles.reel} data-direction={direction} aria-hidden="true">
      <div className={styles.track}>
        {Array.from({ length: 4 }, (_, index) => (
          <div className={styles.sequence} key={index}>
            {sequence.map((frame) => (
              <div className={styles.frame} key={frame.file}>
                <Image src={frame.file} alt="" width={850} height={638} sizes="(max-width: 700px) 38vw, 280px" />
                <span>{frame.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
