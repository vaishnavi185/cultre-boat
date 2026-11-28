"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./PRSections.module.css";

const filters = ["All", "Media", "Celebrity", "Influencers"] as const;
const visuals = [
  { file: "media-buzzfeed", category: "Media", label: "BuzzFeed India bridal editorial", alt: "BuzzFeed coverage of the Ileana D’Cruz bridal shoot" },
  { file: "media-celebration", category: "Media", label: "Cultural celebration", alt: "A celebration with guests in traditional clothing" },
  { file: "stylist-one", category: "Celebrity", label: "Stylist portfolio", alt: "Fashion portrait featuring striped trousers" },
  { file: "stylist-two", category: "Celebrity", label: "Stylist portfolio", alt: "A look from Cultre Boat’s stylist portfolio" },
  { file: "creator-one", category: "Influencers", label: "Creator fashion shoot", alt: "Two creators posing in black outfits" },
  { file: "creator-two", category: "Influencers", label: "Creator portfolio", alt: "An image from Cultre Boat’s influencer portfolio" },
];

export default function PortfolioGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? visuals : visuals.filter(({ category }) => category === filter);

  return (
    <section className={styles.section} aria-labelledby="portfolio-title">
      <h2 id="portfolio-title">Portfolio gallery</h2>
      <div className={styles.filters} role="group" aria-label="Filter portfolio">
        {filters.map((category) => (
          <button key={category} type="button" aria-pressed={filter === category} aria-controls="portfolio-results" onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      <p role="status" className={styles.srOnly}>{visible.length} portfolio images shown</p>
      <div id="portfolio-results" className={styles.grid}>
        {visible.map(({ file, category, label, alt }) => (
          <figure className={styles.visual} key={file}>
            <div>
              <Image src={`/pr/${file}.webp`} alt={alt} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw" />
            </div>
            <figcaption><span>{label}</span><small>{category}</small></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
