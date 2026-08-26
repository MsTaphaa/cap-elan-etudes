import GuidePage, { type FaqEntry } from "../components/GuidePage";
import { guideMetadata } from "../seo";

const title = "Visa étudiant France depuis le Maroc : étapes et préparation";
const description = "Préparer un visa étudiant pour la France depuis le Maroc en 2026 : pré-consulaire Études en France, France-Visas, justificatifs et VLS-TS.";

export const metadata = guideMetadata({
  path: "/visa-etudiant-france-maroc",
  title: "Visa étudiant France depuis le Maroc : guide 2026",
  description,
  ogTitle: title,
});

const faq: FaqEntry[] = [
  {
    question: "Le visa se demande-t-il directement après l’admission ?",
    answer:
      "Depuis le Maroc, la procédure pré-consulaire Études en France doit généralement être complétée avant la demande France-Visas. Suivez l’ordre indiqué pour votre situation.",
  },
  {
    question: "Quels justificatifs financiers faut-il fournir ?",
    answer:
      "L’assistant France-Visas fournit la liste personnalisée. Le niveau minimal de ressources et les preuves acceptées peuvent évoluer ; vérifiez-les à la date du dépôt.",
  },
  {
    question: "Peut-on garantir un VLS-TS étudiant ?",
    answer:
      "Non. La décision appartient exclusivement aux autorités compétentes, même lorsque le dossier est complet.",
  },
];

export default function VisaEtudiantGuide() {
  return (
    <GuidePage
      path="/visa-etudiant-france-maroc"
      eyebrow="Après l’admission"
      title={title}
      lede="Un repère à jour pour passer de l’admission à la procédure pré-consulaire, puis préparer la demande France-Visas sans confondre assistance et décision consulaire."
      readTime="Lecture : 7 min"
      about={["Visa étudiant France", "France-Visas", "VLS-TS étudiant", "Études en France"]}
      faq={faq}
      sources={[
        { label: "Campus France Maroc — Vous avez obtenu une pré-inscription", href: "https://www.maroc.campusfrance.org/vous-avez-obtenu-une-pre-inscription" },
        { label: "France-Visas — Étudiant", href: "https://www.france-visas.gouv.fr/web/france-visas/etudiant" },
        { label: "France-Visas — Portail officiel et actualités", href: "https://france-visas.gouv.fr/fr/web/france-visas" },
        { label: "Service-Public.fr — VLS-TS étudiant", href: "https://www.service-public.fr/particuliers/vosdroits/F2231?lang=fr" },
      ]}
    >
      <section>
        <h2>Le visa commence après une admission ou une pré-inscription</h2>
        <p>Pour un étudiant non ressortissant de l’Union européenne résidant au Maroc et ayant besoin d’un visa de long séjour pour études, Campus France Maroc indique qu’une procédure pré-consulaire « Je suis accepté » doit être suivie sur Études en France avant la demande de visa. Cette étape s’applique aussi à certaines admissions obtenues en dehors de la plateforme.</p>
        <div className="guide-callout alert">
          <strong>Information datée</strong>
          <p>France-Visas annonce que les dossiers déposés à compter du 1er août 2026 doivent justifier au minimum 877,50 € de ressources mensuelles. Cette règle a été vérifiée le 12 août 2026 ; contrôlez-la de nouveau sur France-Visas avant tout dépôt.</p>
        </div>
      </section>

      <section>
        <p className="section-kicker">Le parcours administratif</p>
        <h2>Les cinq étapes à distinguer</h2>
        <ol className="guide-steps">
          <li><span>01</span><div><h3>Confirmer l’admission et le choix définitif</h3><p>Vérifiez l’identité de l’établissement, l’intitulé, la rentrée, le niveau, les frais et les conditions encore à remplir.</p></div></li>
          <li><span>02</span><div><h3>Compléter « Je suis accepté »</h3><p>Suivez la procédure pré-consulaire publiée par Campus France Maroc et attendez les validations demandées avant de passer à l’étape suivante.</p></div></li>
          <li><span>03</span><div><h3>Utiliser l’assistant France-Visas</h3><p>Renseignez votre situation réelle. L’assistant officiel détermine le type de visa et la liste de justificatifs applicable ; une checklist générique ne le remplace pas.</p></div></li>
          <li><span>04</span><div><h3>Préparer le dépôt et le rendez-vous</h3><p>Contrôlez la validité, la lisibilité et la cohérence des pièces. Numérisez les justificatifs lorsque l’application France-Visas le demande et respectez le canal de dépôt indiqué.</p></div></li>
          <li><span>05</span><div><h3>Anticiper l’arrivée en France</h3><p>Pour une formation de plus de trois mois, France-Visas indique généralement un visa de long séjour valant titre de séjour. Suivez les formalités de validation après l’arrivée dans le délai officiel.</p></div></li>
        </ol>
      </section>

      <section>
        <h2>Préparer les preuves sans fabriquer un « dossier parfait »</h2>
        <p>Les justificatifs doivent être authentiques, traçables et adaptés à votre situation. L’attestation d’inscription ou de pré-inscription est notamment centrale. Pour le reste, la liste personnalisée de l’assistant France-Visas prévaut : identité, ressources, hébergement, assurance ou autres éléments selon le cas.</p>
        <div className="guide-grid">
          <div><strong>Études</strong><p>Admission, cohérence du projet et conditions d’inscription.</p></div>
          <div><strong>Ressources</strong><p>Montants, origine et disponibilité expliqués par des preuves vérifiables.</p></div>
          <div><strong>Installation</strong><p>Hébergement et organisation de l’arrivée compatibles avec le projet présenté.</p></div>
        </div>
      </section>

      <section>
        <h2>Erreurs qui créent des incohérences</h2>
        <ul className="guide-bullets">
          <li>Présenter des montants ou engagements impossibles à vérifier.</li>
          <li>Utiliser des dates différentes entre admission, formulaire et réservation.</li>
          <li>Déposer une pièce illisible, expirée ou ne correspondant pas au demandeur.</li>
          <li>Confier ses identifiants, codes de validation ou originaux à un intermédiaire.</li>
          <li>Acheter un faux document ou une fausse réservation.</li>
          <li>Prendre une information ancienne pour la règle applicable à la date du dépôt.</li>
        </ul>
      </section>

      <section>
        <h2>Aucune assistance ne garantit la décision</h2>
        <p>Une aide privée peut organiser la checklist, contrôler les contradictions et vous renvoyer vers la source officielle. Elle ne peut pas influencer l’autorité consulaire, accélérer un traitement ou garantir le visa. France-Visas recommande d’ailleurs la prudence face aux entreprises qui prétendent assister à l’obtention d’un visa.</p>
      </section>

      <section>
        <h2>Questions fréquentes</h2>
        <div className="guide-faq">
          <details><summary>Le visa se demande-t-il directement après l’admission ? <span>+</span></summary><p>Depuis le Maroc, la procédure pré-consulaire Études en France doit généralement être complétée avant la demande France-Visas. Suivez l’ordre indiqué pour votre situation.</p></details>
          <details><summary>Quels justificatifs financiers faut-il fournir ? <span>+</span></summary><p>L’assistant France-Visas fournit la liste personnalisée. Le niveau minimal de ressources et les preuves acceptées peuvent évoluer ; vérifiez-les à la date du dépôt.</p></details>
          <details><summary>Peut-on garantir un VLS-TS étudiant ? <span>+</span></summary><p>Non. La décision appartient exclusivement aux autorités compétentes, même lorsque le dossier est complet.</p></details>
        </div>
      </section>
    </GuidePage>
  );
}
