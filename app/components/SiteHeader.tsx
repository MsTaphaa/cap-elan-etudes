"use client";

import { useState } from "react";
import ArrowIcon from "./ArrowIcon";
import { whatsappLink } from "../data/site";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#accueil" aria-label="Cap Élan, accueil">
        <span className="brand-mark" aria-hidden="true">CÉ</span>
        <span className="brand-copy">
          <strong>Cap Élan</strong>
          <small>Études France</small>
        </span>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      <nav id="site-navigation" className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navigation principale">
        <a href="#methode" onClick={() => setMenuOpen(false)}>Méthode</a>
        <a href="#calendrier-deadlines" onClick={() => setMenuOpen(false)}>Calendrier</a>
        <a href="#offres" onClick={() => setMenuOpen(false)}>Offres</a>
        <a href="#simulateur-budget" onClick={() => setMenuOpen(false)}>Budget</a>
        <a href="#guides" onClick={() => setMenuOpen(false)}>Guides</a>
        <a href="#temoignages" onClick={() => setMenuOpen(false)}>Témoignages</a>
        <a href="#questions" onClick={() => setMenuOpen(false)}>Questions</a>
      </nav>

      <a className="header-cta" href={whatsappLink("Bonjour Cap Élan, je souhaite échanger avec un conseiller au sujet de mon projet d’études en France.")} target="_blank" rel="noreferrer">WhatsApp <ArrowIcon /></a>
    </header>
  );
}
