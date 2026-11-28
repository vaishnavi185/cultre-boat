import Link from "next/link";
import styles from "./Services.module.css";

const services = [
  {
    title: "Brand Strategy & Identity",
    description: "Positioning, visual language, tone of voice, and packaging systems built to endure trends and anchor cultural relevance.",
    specialties: ["Brand Books", "Visual Identity"],
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.5 8.5l-2 5-5 2 2-5 5-2Z",
  },
  {
    title: "Public Relations & Media",
    description: "High-impact press placements, founder profiling, curated media mailers, and cultural launch campaigns across Tier-1 publications.",
    specialties: ["Press Placements", "Media Relations"],
    core: true,
    icon: "M8 20H5a2 2 0 0 1-2-2V8h5m0 12h11a2 2 0 0 0 2-2V4H8v16Zm3-12h7m-7 4h7m-7 4h4",
  },
  {
    title: "Social & Digital Storytelling",
    description: "Editorial Instagram curation, short-form reels, copywriting, and community-first digital ecosystems that turn followers into patrons.",
    specialties: ["Content Studio", "Campaigns"],
    icon: "m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z",
  },
  {
    title: "Visual Production & Styling",
    description: "Lookbooks, culinary & spatial photography, set styling, and tactile film campaigns produced from concept to final edit.",
    specialties: ["Lookbooks", "Art Direction"],
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0-4 7m12-2h-8m7 9-4-7m-3 11 4-7M4 16h8M5 7l4 7",
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className={styles.inner}>
        <header className={styles.intro}>
          <h2 id="services-title">Four currents that power <em>every</em> brand story.</h2>
          <p>We blend editorial rigor with cultural intuition so your brand earns genuine conversation.</p>
        </header>
        <div className={styles.cards}>
          {services.map((service, index) => (
            <article key={service.title} className={styles.card} data-core={service.core}>
              {service.core && <span className={styles.badge}>Core specialty</span>}
              <div className={styles.cardHeader}>
                <span aria-hidden="true">0{index + 1}.</span>
                <svg width="50" height="50" viewBox="0 0 50 50" fill="none" aria-hidden="true">
                  <circle cx="25" cy="25" r="24.5" />
                  <path d={service.icon} transform="translate(13 13)" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {service.core ? (
                <Link href="/pr" className={styles.prLink}>Explore PR page <span aria-hidden="true">→</span></Link>
              ) : (
                <ul className={styles.specialties}>
                  {service.specialties.map((specialty) => <li key={specialty}>{specialty}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
