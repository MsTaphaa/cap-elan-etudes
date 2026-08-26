import type { ReactNode } from "react";
import Link from "next/link";
import {
  BUSINESS_NAME,
  CONTENT_UPDATED,
  getSiteOrigin,
  serializeJsonLd,
  SITE_NAME,
} from "../seo";
import { whatsappLink } from "../data/site";

type Source = {
  label: string;
  href: string;
};

export type FaqEntry = {
  question: string;
  answer: string;
};

type GuidePageProps = {
  path: string;
  eyebrow: string;
  title: string;
  lede: string;
  readTime: string;
  about: string[];
  sources: Source[];
  /** Visible questions rendered by the page; also emitted as FAQPage structured data. */
  faq?: FaqEntry[];
  children: ReactNode;
};

const whatsappUrl = whatsappLink("Bonjour Cap Élan, je souhaite faire le point sur mon projet d’études en France.");

export default async function GuidePage({
  path,
  eyebrow,
  title,
  lede,
  readTime,
  about,
  sources,
  faq,
  children,
}: GuidePageProps) {
  const origin = await getSiteOrigin();
  const pageUrl = `${origin}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: title,
        description: lede,
        inLanguage: "fr-MA",
        datePublished: CONTENT_UPDATED,
        dateModified: CONTENT_UPDATED,
        mainEntityOfPage: pageUrl,
        image: `${origin}/og-seo.png`,
        author: { "@id": `${origin}/#organization` },
        publisher: { "@id": `${origin}/#organization` },
        about,
        keywords: about.join(", "),
        articleSection: eyebrow,
        citation: sources.map((source) => ({
          "@type": "CreativeWork",
          name: source.label,
          url: source.href,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: title, item: pageUrl },
        ],
      },
      ...(faq && faq.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: faq.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ]
        : []),
    ],
  };


  return (
    <main className="guide-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <a className="skip-link" href="#contenu-guide">Aller au contenu</a>

      <header className="guide-header">
        <Link className="brand" href="/" aria-label={`${SITE_NAME}, accueil`}>
          <span className="brand-mark" aria-hidden="true">CÉ</span>
          <span className="brand-copy"><strong>{SITE_NAME}</strong><small>Études France</small></span>
        </Link>
        <nav aria-label="Navigation principale">
          <Link href="/guide-campus-france-maroc">Guide Campus France</Link>
          <Link href="/dossier-campus-france-maroc">Préparer le dossier</Link>
          <Link href="/visa-etudiant-france-maroc">Visa étudiant</Link>
          <Link href="/logement-etudiant-france-maroc">Logement étudiant</Link>
        </nav>
        <Link className="button button-primary guide-header-cta" href="/#offres">Voir les offres</Link>
      </header>

      <article id="contenu-guide">
        <div className="guide-hero">
          <nav className="breadcrumbs" aria-label="Fil d’Ariane">
            <Link href="/">Accueil</Link><span aria-hidden="true">/</span><span>{eyebrow}</span>
          </nav>
          <p className="eyebrow"><span /> {eyebrow}</p>
          <h1>{title}</h1>
          <p className="guide-lede">{lede}</p>
          <div className="guide-meta">
            <span>Mis à jour le 21 août 2026</span>
            <span>{readTime}</span>
            <span>Sources officielles vérifiées</span>
          </div>
        </div>

        <div className="guide-layout">
          <div className="guide-content">{children}</div>

          <aside className="guide-aside" aria-label="À propos de ce guide">
            <div className="guide-aside-card">
              <p className="aside-label">À retenir</p>
              <h2>Les règles officielles passent toujours en premier.</h2>
              <p>{BUSINESS_NAME} est un conseil privé indépendant, non affilié et non accrédité par Campus France, une ambassade ou un consulat.</p>
            </div>
            <div className="guide-aside-card aside-action">
              <p className="aside-label">Besoin d’un regard extérieur ?</p>
              <h2>Faites auditer votre situation.</h2>
              <p>Un échange sans promesse d’admission ni de visa, pour clarifier votre prochain pas.</p>
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Écrire sur WhatsApp <span aria-hidden="true">→</span></a>
            </div>
            <nav className="related-guides" aria-label="Guides associés">
              <strong>Guides associés</strong>
              <Link href="/guide-campus-france-maroc">Procédure Campus France Maroc <span>→</span></Link>
              <Link href="/dossier-campus-france-maroc">Dossier Campus France <span>→</span></Link>
              <Link href="/visa-etudiant-france-maroc">Visa étudiant France <span>→</span></Link>
              <Link href="/logement-etudiant-france-maroc">Logement étudiant France <span>→</span></Link>
            </nav>
          </aside>
        </div>

        <section className="guide-sources" aria-labelledby="sources-title">
          <p className="eyebrow"><span /> Vérifier avant d’agir</p>
          <h2 id="sources-title">Sources officielles</h2>
          <p>Les procédures, calendriers, frais et justificatifs peuvent évoluer. Consultez toujours la version officielle correspondant à votre situation.</p>
          <ul>
            {sources.map((source) => (
              <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} <span aria-hidden="true">→</span></a></li>
            ))}
          </ul>
        </section>
      </article>

      <footer className="guide-footer">
        <div className="section">
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark">CÉ</span>
            <span className="brand-copy"><strong>{SITE_NAME}</strong><small>Études France</small></span>
          </Link>
          <p>Conseil indépendant en orientation et accompagnement administratif pour les étudiants au Maroc qui souhaitent étudier en France.</p>
          <div><Link href="/#methode">Méthode</Link><Link href="/#offres">Offres</Link><Link href="/#questions">Questions fréquentes</Link></div>
          <span>© 2026 {BUSINESS_NAME} · Casablanca, Maroc</span>
        </div>
      </footer>
    </main>
  );
}
