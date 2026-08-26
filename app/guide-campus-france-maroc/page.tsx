import GuidePage, { type FaqEntry } from "../components/GuidePage";
import { guideMetadata } from "../seo";

const title = "Campus France Maroc : procédure Études en France, étape par étape";
const description = "Comprendre la procédure Campus France Maroc en 2026 : Études en France, choix des formations, dossier, calendrier et passage vers la demande de visa.";

export const metadata = guideMetadata({
  path: "/guide-campus-france-maroc",
  title: "Campus France Maroc : procédure et étapes 2026",
  description,
  ogTitle: title,
});

const faq: FaqEntry[] = [
  {
    question: "Campus France est-il obligatoire pour toutes les candidatures ?",
    answer:
      "Non. La procédure dépend notamment de la formation, du profil, de la nationalité et du lieu de résidence. Consultez le tableau officiel correspondant à votre cas.",
  },
  {
    question: "Combien de formations peut-on choisir ?",
    answer:
      "Campus France Maroc indique actuellement un maximum de sept vœux toutes formations confondues sur Études en France. Vérifiez la règle de la campagne en cours avant de finaliser.",
  },
  {
    question: "Une agence peut-elle garantir l’acceptation du dossier ?",
    answer:
      "Non. Les établissements et autorités prennent leurs décisions de façon indépendante. Méfiez-vous de toute promesse d’admission, de visa ou de traitement privilégié.",
  },
];

export default function CampusFranceGuide() {
  return (
    <GuidePage
      path="/guide-campus-france-maroc"
      eyebrow="Guide Campus France Maroc"
      title={title}
      lede="Un parcours clair pour savoir quelle procédure vous concerne, préparer un dossier cohérent et avancer au bon rythme — sans confondre accompagnement privé et décision officielle."
      readTime="Lecture : 8 min"
      about={["Campus France Maroc", "Études en France", "Candidature enseignement supérieur France"]}
      faq={faq}
      sources={[
        { label: "Campus France Maroc — Les procédures de Campus France Maroc", href: "https://www.maroc.campusfrance.org/les-procedures-de-campus-france-maroc" },
        { label: "Campus France Maroc — Procédures selon le profil et la formation", href: "https://www.maroc.campusfrance.org/les-procedures-de-candidatures-selon-la-nationalite-la-formation-et-le-pays-de-residence" },
        { label: "Campus France Maroc — Étudier en France", href: "https://www.maroc.campusfrance.org/etudier-en-france" },
      ]}
    >
      <section>
        <h2>À quoi sert la procédure Études en France au Maroc ?</h2>
        <p>Campus France Maroc distingue deux parcours principaux sur la plateforme Études en France : la procédure de candidature « Je suis candidat » et la procédure pré-consulaire « Je suis accepté ». La première sert à gérer certaines candidatures auprès d’établissements connectés. La seconde intervient lorsqu’une admission ou pré-inscription est déjà obtenue et qu’un visa d’études doit être demandé.</p>
        <div className="guide-callout">
          <strong>Le bon réflexe</strong>
          <p>Ne partez pas du principe que toutes les formations suivent le même circuit. Le niveau visé, le type d’établissement, la nationalité, le diplôme actuel et le pays de résidence déterminent la procédure applicable.</p>
        </div>
      </section>

      <section>
        <p className="section-kicker">La méthode en 6 étapes</p>
        <h2>Construire une candidature qui reste lisible du début à la fin</h2>
        <ol className="guide-steps">
          <li><span>01</span><div><h3>Définir le projet avant d’ouvrir le dossier</h3><p>Précisez le niveau, le domaine, la rentrée visée, le budget et le débouché recherché. Ces choix servent de fil rouge au CV, aux motivations et à la sélection des formations.</p></div></li>
          <li><span>02</span><div><h3>Identifier le bon canal de candidature</h3><p>Vérifiez si la formation relève d’Études en France, de Parcoursup, d’une candidature directe ou d’un autre dispositif. Campus France Maroc publie les cas selon le profil et la formation.</p></div></li>
          <li><span>03</span><div><h3>Préparer les informations et pièces</h3><p>Rassemblez les éléments d’identité, le parcours académique, les justificatifs linguistiques demandés et les documents propres à chaque formation. Utilisez uniquement la liste officielle affichée pour votre situation.</p></div></li>
          <li><span>04</span><div><h3>Sélectionner des formations cohérentes</h3><p>Le portail Campus France Maroc présente actuellement jusqu’à sept vœux, toutes formations confondues. Une sélection solide associe ambition, cohérence académique, prérequis vérifiés et solutions réalistes.</p></div></li>
          <li><span>05</span><div><h3>Relire avant la soumission</h3><p>Contrôlez les dates, intitulés, notes, pièces, langues et motivations. Une information contradictoire entre le formulaire, le CV et les justificatifs fragilise la compréhension du projet.</p></div></li>
          <li><span>06</span><div><h3>Suivre les réponses puis passer au pré-consulaire</h3><p>Après une admission, confirmez le choix définitif et suivez la procédure « Je suis accepté » si elle s’applique. La demande de visa reste une démarche distincte, instruite par les autorités compétentes.</p></div></li>
        </ol>
      </section>

      <section>
        <h2>Calendrier : travailler avec des échéances vérifiées</h2>
        <p>Les dates varient selon la campagne et la formation. Construisez votre planning à partir du calendrier officiel de l’année visée, puis ajoutez une marge pour la certification de langue, les traductions éventuelles, les demandes de pièces et les corrections.</p>
        <div className="guide-grid">
          <div><strong>Avant la campagne</strong><p>Projet, budget, niveau linguistique et premières formations.</p></div>
          <div><strong>Pendant la candidature</strong><p>Saisie, documents, motivations, paiement officiel et suivi du dossier.</p></div>
          <div><strong>Après les réponses</strong><p>Choix définitif, procédure pré-consulaire, logement et visa.</p></div>
        </div>
      </section>

      <section>
        <h2>Ce qu’un accompagnement privé peut — et ne peut pas — faire</h2>
        <p>Un conseil indépendant peut aider à structurer le projet, organiser les pièces, améliorer la clarté des textes et contrôler la cohérence administrative. Il ne peut ni représenter Campus France, ni obtenir un traitement prioritaire, ni garantir une admission ou un visa. Le candidat conserve ses accès, valide ses informations et règle les frais officiels directement auprès des organismes concernés.</p>
      </section>

      <section>
        <h2>Questions fréquentes</h2>
        <div className="guide-faq">
          <details><summary>Campus France est-il obligatoire pour toutes les candidatures ? <span>+</span></summary><p>Non. La procédure dépend notamment de la formation, du profil, de la nationalité et du lieu de résidence. Consultez le tableau officiel correspondant à votre cas.</p></details>
          <details><summary>Combien de formations peut-on choisir ? <span>+</span></summary><p>Campus France Maroc indique actuellement un maximum de sept vœux toutes formations confondues sur Études en France. Vérifiez la règle de la campagne en cours avant de finaliser.</p></details>
          <details><summary>Une agence peut-elle garantir l’acceptation du dossier ? <span>+</span></summary><p>Non. Les établissements et autorités prennent leurs décisions de façon indépendante. Méfiez-vous de toute promesse d’admission, de visa ou de traitement privilégié.</p></details>
        </div>
      </section>
    </GuidePage>
  );
}
