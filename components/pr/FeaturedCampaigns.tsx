import styles from "./PRSections.module.css";

const campaigns = [
  {
    brand: "Pernia’s Popup Shop",
    objective: "Challenge bridal stereotypes through a festive editorial with Ileana D’Cruz.",
    role: "The studio’s PR portfolio showcases the feature. BuzzFeed quotes Sanya Jain on the editorial direction for Pernia’s Popup Shop.",
    placement: "BuzzFeed India featured the shoot and its unconventional take on bridal style.",
    href: "https://www.buzzfeed.com/andreborges/ileana-dcruz-did-a-non-sanskaari-bridal-photo-shoot-and-didn",
    link: "View Coverage",
  },
  {
    brand: "Kelby Huston",
    objective: "Build recognition for the brand’s understated take on luxury.",
    role: "Content creation and management, influencer collaboration, and creative consultancy.",
    placement: "The case study documents influencer collaborations. Individual placements are unpublished.",
    href: "https://www.cultreboat.in/Brands/kelby-huston",
    link: "View Case Study",
  },
  {
    brand: "Supria Munjal",
    objective: "Build visibility for the clothing brand with creator-led content.",
    role: "Content creation and management, influencer collaboration, and creative consultancy.",
    placement: "The case study documents influencer collaborations. Individual placements are unpublished.",
    href: "https://www.cultreboat.in/Brands/supria-munjal",
    link: "View Case Study",
  },
];

export default function FeaturedCampaigns() {
  return (
    <section id="pr-work" className={styles.section} aria-labelledby="campaigns-title">
      <h2 id="campaigns-title">Featured campaigns</h2>
      <div className={styles.grid}>
        {campaigns.map((campaign) => (
          <article className={styles.card} key={campaign.brand}>
            <h3>{campaign.brand}</h3>
            <dl className={styles.details}>
              <dt>Objective</dt><dd>{campaign.objective}</dd>
              <dt>Cultre Boat’s role</dt><dd>{campaign.role}</dd>
              <dt>Placement</dt><dd>{campaign.placement}</dd>
            </dl>
            <a className={styles.textLink} href={campaign.href}>{campaign.link} <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
