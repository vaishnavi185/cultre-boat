import styles from "./PRSections.module.css";

const services = [
  { title: "Media & Editorial", description: "Find the story worth pitching, build relationships with editors, and plan coverage around launches and milestones." },
  { title: "Celebrity & Stylist Placements", description: "Source talent and work with stylists to place products in relevant shoots, appearances, and editorial looks." },
  { title: "Influencer Collaborations", description: "Find creators whose audiences align with your brand, then shape briefs and coordinate content from concept to delivery." },
];

export default function PRServices() {
  return (
    <section className={styles.section} aria-labelledby="pr-services-title">
      <h2 id="pr-services-title">PR services</h2>
      <div className={styles.grid}>
        {services.map(({ title, description }) => (
          <article className={styles.card} key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
