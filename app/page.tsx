import Link from "next/link";
import BudgetSimulator from "./components/BudgetSimulator";
import DeadlineCountdown from "./components/DeadlineCountdown";
import DiagnosticQuiz from "./components/DiagnosticQuiz";
import SiteHeader from "./components/SiteHeader";
import ArrowIcon from "./components/ArrowIcon";
import { packOffers, whatsappLink } from "./data/site";

const faqs = [
  {
    q: "Quels packs incluent la création du CV et des motivations ?",
    a: "Les Packs Sérénité et Excellence VIP incluent la préparation du CV, des lettres de motivation et des autres documents de candidature nécessaires. Avec le Pack Essentiel, l’étudiant prépare et fournit lui-même ces documents ; nous apportons la stratégie, la checklist et le paramétrage du dossier.",
  },
  {
    q: "Pouvez-vous garantir mon admission ou mon visa ?",
    a: "Non — aucune agence sérieuse ne le peut. Notre engagement est une obligation de moyens : stratégie, préparation et contrôle administratif rigoureux. La décision finale appartient aux établissements et aux autorités compétentes.",
  },
  {
    q: "Quand faut-il commencer son dossier ?",
    a: "Idéalement dès septembre. Commencer tôt laisse le temps de clarifier votre projet, choisir les bonnes formations et préparer les tests de langue sans précipitation.",
  },
  {
    q: "Accompagnez-vous les candidatures hors Campus France ?",
    a: "Oui. Nous pouvons aussi structurer les candidatures auprès d’établissements privés non connectés et coordonner les démarches administratives associées.",
  },
  {
    q: "Mes documents personnels sont-ils protégés ?",
    a: "Les dossiers académiques, pièces d’identité et justificatifs financiers sont traités comme des données sensibles, avec accès limité et vérification stricte des documents transmis.",
  },
];

const testimonials = [
  {
    quote: "J’avais un parcours atypique et aucune idée de comment le présenter. Le diagnostic a remis mon projet à plat et mes choix de formations sont enfin devenus cohérents.",
    author: "Yassine B.",
    detail: "Accompagnement dossier · Licence 3 économie",
  },
  {
    quote: "Tout est passé au crible : relevés, CV, motivations, pièces administratives. Le jour de la soumission, je savais exactement ce que contenait mon dossier.",
    author: "Salma E.",
    detail: "Pack Sérénité · Master droit des affaires",
  },
  {
    quote: "Après l’admission, j’ai été guidée pas à pas pour le visa, le justificatif de ressources et le logement. Je suis partie avec un calendrier clair.",
    author: "Imane R.",
    detail: "Pack Excellence VIP · Départ préparé",
  },
];

export default function Home() {
  return (
    <div>
      <a className="skip-link" href="#contenu">Aller au contenu</a>

      <SiteHeader />

      <main id="contenu">
        <section className="hero" id="accueil">
          <div className="hero-copy">
            <p className="eyebrow">Conseil en orientation · Casablanca</p>
            <h1>Votre projet d’études en France, <em>préparé avec méthode.</em></h1>
            <p className="hero-lede">
              Cap Élan accompagne les étudiants au Maroc dans leurs choix de formation, leur dossier Campus France et, après admission, leurs démarches de visa et de logement.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#diagnostic">Faire le point <ArrowIcon /></a>
              <a className="text-link" href="#offres">Voir les offres</a>
            </div>
            <p className="hero-proof"><strong>Premier échange sans engagement.</strong> Aucun document personnel demandé avant de définir votre besoin.</p>
          </div>

          <aside className="hero-panel" aria-label="Les étapes de l’accompagnement">
            <p>Votre parcours avec Cap Élan</p>
            <ol>
              <li><span>01</span><div><strong>Clarifier votre projet</strong><small>Profil, objectifs, budget et calendrier.</small></div></li>
              <li><span>02</span><div><strong>Choisir les formations</strong><small>Une sélection cohérente avec votre parcours.</small></div></li>
              <li><span>03</span><div><strong>Préparer la candidature</strong><small>Contenu adapté au pack choisi.</small></div></li>
              <li><span>04</span><div><strong>Anticiper le départ</strong><small>Visa et logement après admission.</small></div></li>
            </ol>
            <div className="hero-panel-note"><strong>Important</strong><span>Service privé indépendant. Admission et visa jamais garantis.</span></div>
          </aside>
        </section>

        <section className="trust-strip section" aria-label="Nos engagements">
          <p><strong>Conseil indépendant</strong><span>Non affilié à Campus France</span></p>
          <p><strong>Tarifs affichés</strong><span>Prestations et exclusions précisées</span></p>
          <p><strong>Suivi personnalisé</strong><span>Un interlocuteur pour votre dossier</span></p>
        </section>

        <section className="method section" id="methode">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Notre accompagnement</p>
              <h2>Ce que nous faisons, concrètement.</h2>
            </div>
            <p>Une bonne candidature relie votre parcours, votre choix d’études et votre avenir professionnel. Nous veillons à ce que chaque pièce raconte la même histoire — la vôtre.</p>
          </div>

          <div className="method-grid">
            <article className="method-card featured-method">
              <span className="card-number">01</span>
              <h3>Orientation & stratégie</h3>
              <p>Nous transformons vos ambitions en choix réalistes, progressifs et défendables.</p>
              <ul><li>Profil académique</li><li>Sélection des formations</li><li>Projet professionnel</li></ul>
            </article>
            <article className="method-card">
              <span className="card-number">02</span>
              <h3>Dossier & candidatures</h3>
              <p>Nous organisons le dossier et, selon le pack choisi, préparons les documents avant soumission.</p>
              <ul><li>CV & motivations selon le pack</li><li>Études en France</li><li>Contrôle final</li></ul>
            </article>
            <article className="method-card">
              <span className="card-number">03</span>
              <h3>Visa & installation</h3>
              <p>Nous passons chaque justificatif au crible et préparons votre arrivée.</p>
              <ul><li>Audit financier</li><li>France-Visas</li><li>Logement & départ</li></ul>
            </article>
          </div>

          <div className="integrity-banner">
            <span className="integrity-icon" aria-hidden="true">!</span>
            <p><strong>Notre promesse : la rigueur, pas les raccourcis.</strong> Cap Élan Conseil est un service privé indépendant, non affilié et non accrédité par Campus France, une ambassade ou un consulat. Nous ne garantissons jamais une admission ou un visa.</p>
            <a href="#questions">Notre éthique <ArrowIcon /></a>
          </div>
        </section>

        <DeadlineCountdown />

        <section className="offers section" id="offres">
          <div className="section-heading offers-heading">
            <div>
              <p className="eyebrow">Formules d’accompagnement</p>
              <h2>Trois niveaux de suivi.</h2>
            </div>
            <p>
              Des tarifs clairs, annoncés dès le départ, sans frais cachés. Vous choisissez le niveau d’aide dont vous avez besoin — rien de plus.
              <a className="offers-diagnostic-link" href="#diagnostic">Pas sûr de votre choix ? Faire le diagnostic <ArrowIcon /></a>
            </p>
          </div>
          <div className="offer-grid">
            {packOffers.map((offer) => (
              <article className={offer.featured ? "offer-card featured-offer" : "offer-card"} key={offer.name}>
                {offer.featured && <span className="popular">Suivi renforcé</span>}
                <div className="offer-title"><span>Pack</span><h3>{offer.name}</h3></div>
                <p>{offer.description}</p>
                <p className="offer-scope">{offer.detail}</p>
                <div className="price"><strong>{offer.price}</strong><span>MAD<br /><small>tarif en ligne</small></span></div>
                <a
                  className={offer.featured ? "button button-light" : "button button-outline"}
                  href={whatsappLink(`Bonjour Cap Élan, je souhaite choisir le Pack ${offer.name} à ${offer.price} MAD. Pouvez-vous confirmer qu’il correspond à mon projet et m’envoyer les informations pour le virement bancaire ?`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Choisir via WhatsApp <ArrowIcon />
                </a>
                <ul>{offer.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
              </article>
            ))}
          </div>

          <p className="official-fees-note">
            Les frais officiels Campus France, visa, banque et établissements ne sont pas inclus. Ils sont payés directement par l’étudiant auprès de l’organisme concerné.
          </p>

          <div className="payment-panel">
            <div className="payment-heading">
              <span className="payment-icon" aria-hidden="true">→</span>
              <div><small>Paiement simple & traçable</small><strong>Par virement bancaire</strong></div>
            </div>
            <ol>
              <li><span>01</span><p><strong>Choisissez votre pack</strong><small>Ou demandez conseil avant de décider.</small></p></li>
              <li><span>02</span><p><strong>Écrivez-nous sur WhatsApp</strong><small>Au +212 606 602 326.</small></p></li>
              <li><span>03</span><p><strong>Recevez les coordonnées bancaires</strong><small>Le suivi démarre après confirmation du virement.</small></p></li>
            </ol>
            <a className="button button-primary" href={whatsappLink("Bonjour Cap Élan, je souhaite recevoir les informations de paiement par virement bancaire pour commencer mon accompagnement.")} target="_blank" rel="noreferrer">Demander les informations <ArrowIcon /></a>
            <p className="payment-safety">Pour votre sécurité, vérifiez que le nom du bénéficiaire correspond à celui indiqué sur votre facture avant tout virement.</p>
          </div>

          <div className="alacarte">
            <div><span>Après admission</span><strong>Visa & logement</strong><p>Audit financier, dépôt du visa et aide au logement.</p><b>1 200 MAD</b></div>
          </div>
        </section>

        <BudgetSimulator />

        <section className="diagnostic" id="diagnostic">
          <div className="diagnostic-inner section">
            <div className="diagnostic-copy">
              <p className="eyebrow">Diagnostic express</p>
              <h2>Quel accompagnement vous convient ?</h2>
              <p>Trois réponses suffisent pour identifier le niveau d’accompagnement le plus pertinent.</p>
              <div className="privacy-note"><p><strong>Aucun document demandé.</strong><br />Ce pré-diagnostic reste indicatif et sans engagement.</p></div>
            </div>

            <DiagnosticQuiz />
          </div>
        </section>

        <section className="resources section" id="guides">
          <div className="section-heading resources-heading">
            <div>
              <p className="eyebrow">Ressources vérifiées</p>
              <h2>Des guides pratiques.</h2>
            </div>
            <p>Des guides pratiques, datés et reliés aux sources officielles pour préparer chaque étape sans dépendre d’une information ancienne ou imprécise.</p>
          </div>
          <div className="resource-grid">
            <article className="resource-card">
              <span>Guide 01 · 8 min</span>
              <h3>Campus France Maroc : procédure étape par étape</h3>
              <p>Quel circuit suivre, comment organiser les choix et quand passer de la candidature au pré-consulaire.</p>
              <Link href="/guide-campus-france-maroc">Lire le guide <ArrowIcon /></Link>
            </article>
            <article className="resource-card">
              <span>Guide 02 · 7 min</span>
              <h3>Dossier Campus France : pièces et cohérence</h3>
              <p>Une checklist pour contrôler le parcours, le CV, les motivations et chaque document avant soumission.</p>
              <Link href="/dossier-campus-france-maroc">Préparer le dossier <ArrowIcon /></Link>
            </article>
            <article className="resource-card">
              <span>Guide 03 · 7 min</span>
              <h3>Visa étudiant France depuis le Maroc</h3>
              <p>Les étapes après l’admission, le rôle de France-Visas et les points à vérifier pour la campagne 2026.</p>
              <Link href="/visa-etudiant-france-maroc">Voir les étapes <ArrowIcon /></Link>
            </article>
            <article className="resource-card">
              <span>Guide 04 · 7 min</span>
              <h3>Logement étudiant en France</h3>
              <p>CROUS, parc privé, garantie du loyer et justificatif d’hébergement : chercher efficacement depuis le Maroc.</p>
              <Link href="/logement-etudiant-france-maroc">Trouver un logement <ArrowIcon /></Link>
            </article>
          </div>
          <p className="resource-update">Informations officielles vérifiées le 21 août 2026 · Les procédures et montants peuvent évoluer.</p>
        </section>

        <section className="testimonials section" id="temoignages">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Ils nous ont fait confiance</p>
              <h2>Des parcours qui avancent.</h2>
            </div>
            <p>Chaque accompagnement est unique. Voici ce que quelques étudiants retiennent de leur expérience avec Cap Élan.</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <figure className="testimonial-card" key={item.author}>
                <blockquote>{item.quote}</blockquote>
                <figcaption><strong>{item.author}</strong><small>{item.detail}</small></figcaption>
              </figure>
            ))}
          </div>
          <p className="testimonial-note">Retours d’expérience individuels : chaque dossier est différent et aucun résultat n’est garanti.</p>
        </section>

        <section className="faq section" id="questions">
          <div className="faq-heading">
            <p className="eyebrow">Avant de vous lancer</p>
            <h2>Questions fréquentes.</h2>
            <p>Parce qu’une relation de confiance commence par de la transparence.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.q} open={index === 0}>
                <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.q}<i aria-hidden="true">+</i></summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing section">
          <p className="eyebrow">Premier échange</p>
          <h2>Parlons de votre projet.</h2>
          <p>Un premier échange pour comprendre votre profil, vos ambitions et votre calendrier.</p>
          <a className="button button-light" href={whatsappLink("Bonjour Cap Élan, je souhaite faire le point sur mon projet d’études en France avec un conseiller.")} target="_blank" rel="noreferrer">Écrire sur WhatsApp <ArrowIcon /></a>
          <small>Sans engagement • Réponse personnalisée • Confidentialité</small>
        </section>
      </main>

      <footer>
        <div className="footer-top section">
          <a className="brand footer-brand" href="#accueil">
            <span className="brand-mark">CÉ</span>
            <span className="brand-copy"><strong>Cap Élan</strong><small>Études France</small></span>
          </a>
          <p>Conseil en orientation et accompagnement administratif pour les étudiants marocains qui souhaitent étudier en France.</p>
          <div className="footer-links"><Link href="/guide-campus-france-maroc">Guide Campus France</Link><Link href="/dossier-campus-france-maroc">Préparer le dossier</Link><Link href="/visa-etudiant-france-maroc">Guide visa étudiant</Link><Link href="/logement-etudiant-france-maroc">Guide logement</Link><a href="#offres">Offres</a></div>
          <a className="footer-mail" href={whatsappLink("Bonjour Cap Élan, je souhaite plus d’informations sur votre accompagnement.")} target="_blank" rel="noreferrer">+212 606 602 326 <ArrowIcon /></a>
        </div>
        <div className="footer-bottom section">
          <span>© 2026 Cap Élan Conseil</span>
          <span>Casablanca • Maroc</span>
          <span>Service privé indépendant • Non affilié à Campus France</span>
        </div>
      </footer>

      <a className="mobile-sticky" href={whatsappLink("Bonjour Cap Élan, je souhaite parler de mon projet d’études en France.")} target="_blank" rel="noreferrer">Écrire sur WhatsApp <ArrowIcon /></a>
    </div>
  );
}
