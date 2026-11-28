"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

const upcomingPages = ["Voyages", "Press"];

export default function Navbar({ page = "home" }: { page?: "home" | "pr" }) {
  const [activeSection, setActiveSection] = useState<"home" | "services" | "contact">("home");

  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (page !== "home") return;
    function updateActiveSection() {
      const midpoint = window.innerHeight / 2;
      const contact = document.getElementById("contact");
      const services = document.getElementById("services");

      if (contact && contact.getBoundingClientRect().top <= midpoint) {
        setActiveSection("contact");
        return;
      }
      setActiveSection(services && services.getBoundingClientRect().top <= midpoint ? "services" : "home");
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [page]);
  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen && menuButton.current?.getClientRects().length) {
          setMenuOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <div className={styles.masthead}>
        <svg className={styles.compass} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="m15.5 8.5-2 5-5 2 2-5z" />
        </svg>
        <Link href="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
          <svg width="29" height="29" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <path d="m14 2 11 11-11 11L3 13 14 2Zm-6 6 12 10m0-10L8 18M2 26h24" />
          </svg>
          Cultre Boat
        </Link>
        <button
          ref={menuButton}
          type="button"
          className={styles.menuToggle}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
        <label className={styles.search}>
          <input type="search" placeholder="I’m searching for..." aria-label="Site search" disabled />
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
        </label>
      </div>
      <nav
        id={menuId}
        className={styles.nav}
        data-open={menuOpen}
        aria-label="Main navigation"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) {
            setMenuOpen(false);
          }
        }}
      >
        {page === "home" ? (
          <a href="#" aria-current={activeSection === "home" ? "location" : undefined}>Home</a>
        ) : (
          <Link href="/">Home</Link>
        )}
        <Link href="/pr" aria-current={page === "pr" ? "page" : undefined}>PR &amp; Media</Link>
        {page === "home" ? (
          <a href="#services" aria-current={activeSection === "services" ? "location" : undefined}>Services</a>
        ) : (
          <Link href="/#services">Services</Link>
        )}
        {upcomingPages.map((page) => <span key={page}>{page}</span>)}
        {page === "home" ? (
          <a href="#contact" aria-current={activeSection === "contact" ? "location" : undefined}>Contact</a>
        ) : (
          <Link href="/#contact">Contact</Link>
        )}
      </nav>
    </header>
  );
}
