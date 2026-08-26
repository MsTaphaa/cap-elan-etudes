import GuidePage, { type FaqEntry } from "../components/GuidePage";
import { guideMetadata } from "../seo";

const title = "Logement étudiant en France depuis le Maroc : options et démarches";
const description = "Trouver un logement étudiant en France depuis le Maroc : résidences CROUS, logement privé, colocation, garantie Visale, justificatif d’hébergement pour le visa et calendrier de recherche.";

export const metadata = guideMetadata({
  path: "/logement-etudiant-france-maroc",
  title: "Logement étudiant France : options et démarches depuis le Maroc",
  description,
  ogTitle: title,
});

const faq: FaqEntry[] = [
  {
    question: "Peut-on réserver un logement depuis le Maroc ?",
    answer:
      "Oui. Les résidences CROUS se demandent via la plateforme nationale des services étudiants pendant la campagne officielle, et de nombreuses résidences privées acceptent les réservations à distance. Vérifiez toujours l’identité du bailleur avant tout paiement.",
  },
  {
    question: "Quel justificatif d’hébergement faut-il pour le visa ?",
    answer:
      "Un justificatif couvrant généralement les trois premiers mois est demandé : réservation en foyer ou en résidence, bail, ou attestation d’un tiers qui vous héberge. La liste exacte dépend de votre dossier France-Visas.",
  },
  {
    question: "Visale peut-il se porter garant pour un étudiant international ?",
    answer:
      "Visale peut cautionner le loyer des étudiants selon les conditions d’éligibilité du dispositif. Certains bailleurs exigent en plus un garant physique : anticipez cette question dès le début de la recherche.",
  },
];

export default function LogementGuide() {
  return (
    <GuidePage
      path="/logement-etudiant-france-maroc"
      eyebrow="Guide logement étudiant"
      title={title}
      lede="Depuis le Maroc, la recherche de logement commence bien avant le départ. Comprendre les canaux officiels, les garanties exigées et les échéances évite les décisions précipitées à l’arrivée."
      readTime="Lecture : 7 min"
      about={["Logement étudiant France", "CROUS", "Garantie Visale", "Justificatif d’hébergement visa"]}
      faq={faq}
      sources={[
        { label: "CROUS — Logements étudiants", href: "https://www.crous.fr/" },
        { label: "Visale — Garantie des loyers gratuite", href: "https://www.visale.fr/" },
        { label: "Service public — Aides au logement étudiant", href: "https://www.service-public.fr/particuliers/vosdroits/F31283" },
        { label: "messervices.etudiant.gouv.fr — Demandes de logement étudiant", href: "https://messervices.etudiant.gouv.fr/envol/" },
      ]}
    >
      <section>
        <h2>Par quel canal chercher depuis le Maroc ?</h2>
        <p>Trois voies principales existent : les résidences universitaires gérées par le CROUS, le parc privé (studio ou colocation) et les résidences étudiantes privées. Les demandes de logement CROUS se déposent via la plateforme nationale des services étudiants, en même temps que les vœux de formation pour certaines procédures. Le parc privé, lui, se travaille à distance : visites en visio, dossiers de candidature complets et réactivité font la différence.</p>
        <div className="guide-callout">
          <strong>Le bon réflexe</strong>
          <p>Ne versez jamais de loyer ou de dépôt de garantie avant d’avoir vérifié l’identité du bailleur et la réalité du bien. Les annonces trop belles pour un loyer faible ciblent souvent les étudiants internationaux.</p>
        </div>
      </section>

      <section>
        <p className="section-kicker">La méthode en 5 étapes</p>
        <h2>Organiser sa recherche de logement à distance</h2>
        <ol className="guide-steps">
          <li><span>01</span><div><h3>Cibler la ville avant le bien</h3><p>Le budget, la durée de transport et l’offre disponible varient fortement entre Paris, les grandes métropoles et les villes moyennes. Fixez une enveloppe réaliste incluant charges.</p></div></li>
          <li><span>02</span><div><h3>Déposer la demande CROUS dans les délais</h3><p>La demande de logement universitaire suit un calendrier officiel annuel. Préparez dès maintenant vos justificatifs scolaires et sociaux pour ne pas la retarder.</p></div></li>
          <li><span>03</span><div><h3>Sécuriser votre dossier de candidature privé</h3><p>Pièce d’identité, preuve d’admission, justificatifs de ressources ou garant : un dossier complet et cohérent augmente nettement vos chances à distance.</p></div></li>
          <li><span>04</span><div><h3>Vérifier la garantie du loyer</h3><p>Sans revenus en France, la garantie Visale peut se porter caution pour vous. Certains bailleurs exigent aussi un garant physique : anticipez la question avec votre famille ou votre accompagnateur.</p></div></li>
          <li><span>05</span><div><h3>Préparer la première nuit et l’entrée dans les lieux</h3><p>Réservation provisoire, inventaire, état des lieux, assurance habitation : ces étapes conditionnent aussi le justificatif d’hébergement utile aux démarches administratives.</p></div></li>
        </ol>
      </section>

      <section>
        <h2>Logement et demande de visa : ce qu’il faut savoir</h2>
        <p>Pour la procédure pré-consulaire, un justificatif d’hébergement pour les trois premiers mois est généralement demandé. Une réservation temporaire (foyer, résidence hôtelière, hébergement chez un tiers avec attestation) peut suffire au départ ; elle ne remplace pas la recherche d’un logement stable une fois sur place. Les exigences exactes dépendent de votre situation : consultez toujours la liste officielle France-Visas correspondant à votre dossier.</p>
        <div className="guide-grid">
          <div><strong>Résidence CROUS</strong><p>Loyer contenu, dossier social, places limitées — priorité aux démarches dans les temps.</p></div>
          <div><strong>Colocation</strong><p>Budget partagé, dossiers plus souples, contrats à lire attentivement (solidarité des loyers).</p></div>
          <div><strong>Résidence privée</strong><p>Services inclus et réservations à distance plus simples, loyers plus élevés.</p></div>
        </div>
      </section>

      <section>
        <h2>Questions fréquentes</h2>
        <div className="guide-faq">
          <details><summary>Peut-on réserver un logement depuis le Maroc ? <span>+</span></summary><p>Oui. Les résidences CROUS se demandent via la plateforme nationale des services étudiants pendant la campagne officielle, et de nombreuses résidences privées acceptent les réservations à distance. Vérifiez toujours l’identité du bailleur avant tout paiement.</p></details>
          <details><summary>Quel justificatif d’hébergement faut-il pour le visa ? <span>+</span></summary><p>Un justificatif couvrant généralement les trois premiers mois est demandé : réservation en foyer ou en résidence, bail, ou attestation d’un tiers qui vous héberge. La liste exacte dépend de votre dossier France-Visas.</p></details>
          <details><summary>Visale peut-il se porter garant pour un étudiant international ? <span>+</span></summary><p>Visale peut cautionner le loyer des étudiants selon les conditions d’éligibilité du dispositif. Certains bailleurs exigent en plus un garant physique : anticipez cette question dès le début de la recherche.</p></details>
        </div>
      </section>

    </GuidePage>
  );
}
