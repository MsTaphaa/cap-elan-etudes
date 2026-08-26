import GuidePage, { type FaqEntry } from "../components/GuidePage";
import { guideMetadata } from "../seo";

const title = "Dossier Campus France Maroc : pièces, cohérence et checklist";
const description = "Comment préparer un dossier Campus France Maroc clair : documents, CV, motivations, choix de formations, contrôles et erreurs à éviter.";

export const metadata = guideMetadata({
  path: "/dossier-campus-france-maroc",
  title: "Dossier Campus France Maroc : checklist complète",
  description,
  ogTitle: title,
});

const faq: FaqEntry[] = [
  {
    question: "Existe-t-il une liste universelle de pièces ?",
    answer:
      "Non. Les pièces varient selon le profil, la formation et la campagne. La liste affichée par la plateforme et les consignes officielles de l’établissement sont prioritaires.",
  },
  {
    question: "Peut-on utiliser la même motivation partout ?",
    answer:
      "Le fil rouge peut rester commun, mais chaque texte doit expliquer pourquoi la formation concernée correspond au parcours et au projet.",
  },
  {
    question: "Faut-il masquer une année difficile ?",
    answer:
      "Non. Présentez des informations exactes et expliquez brièvement, si nécessaire, le contexte et ce qui a changé depuis.",
  },
];

export default function DossierCampusFranceGuide() {
  return (
    <GuidePage
      path="/dossier-campus-france-maroc"
      eyebrow="Préparer son dossier"
      title={title}
      lede="Une checklist pratique pour présenter un parcours exact, des choix de formation défendables et des documents faciles à vérifier."
      readTime="Lecture : 7 min"
      about={["Dossier Campus France", "Lettre de motivation", "CV étudiant", "Choix de formation"]}
      faq={faq}
      sources={[
        { label: "Campus France Maroc — Guide de la procédure de candidature 2026", href: "https://www.maroc.campusfrance.org/system/files/medias/documents/2026-04/CAMPUS%20-%20Guide%20proce%CC%81dure%20de%20candidature%20MAJ%20MARS%202026.pdf" },
        { label: "Campus France Maroc — Les procédures selon votre situation", href: "https://www.maroc.campusfrance.org/les-procedures-de-candidatures-selon-la-nationalite-la-formation-et-le-pays-de-residence" },
      ]}
    >
      <section>
        <h2>Le dossier doit raconter une seule histoire, vérifiable</h2>
        <p>Un bon dossier ne se résume pas à accumuler des pièces. Les informations du formulaire, les relevés, le CV, les motivations et les choix de formation doivent décrire le même parcours et le même projet. L’objectif est de permettre à un lecteur de comprendre rapidement d’où vous venez, ce que vous voulez étudier et pourquoi la suite est logique.</p>
        <div className="guide-callout">
          <strong>Règle de sécurité</strong>
          <p>N’envoyez jamais de mot de passe, de code SMS ou de faux document à un intermédiaire. Gardez le contrôle de votre compte et validez vous-même toute information soumise en votre nom.</p>
        </div>
      </section>

      <section>
        <p className="section-kicker">Checklist du dossier</p>
        <h2>Quatre blocs à préparer et à contrôler</h2>
        <div className="guide-checklist">
          <article><span>01</span><h3>Identité et coordonnées</h3><ul><li>Nom et prénoms identiques aux documents officiels</li><li>Date de naissance, nationalité et coordonnées exactes</li><li>Document d’identité conforme à la demande du portail</li></ul></article>
          <article><span>02</span><h3>Parcours académique</h3><ul><li>Diplômes, attestations et relevés lisibles</li><li>Années, établissements et intitulés sans contradiction</li><li>Explication factuelle des interruptions ou réorientations</li></ul></article>
          <article><span>03</span><h3>Langue et prérequis</h3><ul><li>Certification demandée pour la formation visée</li><li>Niveau et validité vérifiés dans la règle officielle</li><li>Autres prérequis propres à chaque établissement</li></ul></article>
          <article><span>04</span><h3>Projet et candidatures</h3><ul><li>CV à jour, lisible et factuel</li><li>Motivations adaptées à chaque formation</li><li>Choix cohérents avec le niveau et le projet professionnel</li></ul></article>
        </div>
      </section>

      <section>
        <h2>Choisir les formations avant d’écrire les motivations</h2>
        <p>Commencez par vérifier le niveau d’entrée, les matières enseignées, les prérequis, la langue, le coût et les débouchés. Classez ensuite les choix en trois catégories : ambitieux, cohérents et sécurisants. Cette analyse évite les textes génériques et permet d’expliquer précisément ce que chaque formation apporte à votre trajectoire.</p>
        <div className="guide-grid">
          <div><strong>Cohérence académique</strong><p>Le niveau demandé et les prérequis correspondent-ils à votre parcours ?</p></div>
          <div><strong>Cohérence du projet</strong><p>La formation rapproche-t-elle clairement du métier ou du domaine visé ?</p></div>
          <div><strong>Faisabilité</strong><p>Budget, langue, ville et calendrier sont-ils réalistes ?</p></div>
        </div>
      </section>

      <section>
        <h2>Rédiger une motivation précise, sans formule vide</h2>
        <p>Une motivation utile relie trois éléments : votre acquis, le contenu précis de la formation et la suite envisagée. Citez les enseignements, compétences ou caractéristiques réellement vérifiés sur le site de l’établissement. Évitez les compliments génériques, les classements invérifiables et les promesses disproportionnées.</p>
        <div className="before-after">
          <div><span>À éviter</span><p>« Votre université est prestigieuse et la France est mon rêve depuis toujours. »</p></div>
          <div><span>À rechercher</span><p>« Mon parcours en économie m’a donné une base quantitative ; ce master me permettrait d’approfondir l’analyse de données appliquée à… »</p></div>
        </div>
      </section>

      <section>
        <h2>Le contrôle final avant soumission</h2>
        <ul className="guide-bullets">
          <li>Comparer chaque date du formulaire avec les justificatifs.</li>
          <li>Vérifier l’orthographe exacte des établissements et diplômes.</li>
          <li>Ouvrir chaque fichier après téléversement pour contrôler sa lisibilité.</li>
          <li>Relire les motivations en regard de la fiche officielle de la formation.</li>
          <li>Conserver une copie de la version validée et des preuves de paiement officiel.</li>
          <li>Soumettre avant l’échéance officielle, avec une marge pour corriger un blocage.</li>
        </ul>
      </section>

      <section>
        <h2>Questions fréquentes</h2>
        <div className="guide-faq">
          <details><summary>Existe-t-il une liste universelle de pièces ? <span>+</span></summary><p>Non. Les pièces varient selon le profil, la formation et la campagne. La liste affichée par la plateforme et les consignes officielles de l’établissement sont prioritaires.</p></details>
          <details><summary>Peut-on utiliser la même motivation partout ? <span>+</span></summary><p>Le fil rouge peut rester commun, mais chaque texte doit expliquer pourquoi la formation concernée correspond au parcours et au projet.</p></details>
          <details><summary>Faut-il masquer une année difficile ? <span>+</span></summary><p>Non. Présentez des informations exactes et expliquez brièvement, si nécessaire, le contexte et ce qui a changé depuis.</p></details>
        </div>
      </section>
    </GuidePage>
  );
}
