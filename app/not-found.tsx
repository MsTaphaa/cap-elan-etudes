import Link from "next/link";
import { whatsappLink } from "./data/site";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <p className="eyebrow">Erreur 404</p>
      <h1>Cette page n’existe pas (ou plus).</h1>
      <p>Le lien est peut-être ancien ou mal recopié. Reprenez depuis l’accueil, ou consultez directement nos guides pratiques, datés et reliés aux sources officielles.</p>
      <div className="not-found-actions">
        <Link className="button button-primary" href="/">Retour à l’accueil</Link>
        <Link className="not-found-link" href="/guide-campus-france-maroc">Guide Campus France Maroc →</Link>
        <Link className="not-found-link" href="/dossier-campus-france-maroc">Préparer le dossier →</Link>
        <Link className="not-found-link" href="/visa-etudiant-france-maroc">Visa étudiant France →</Link>
        <Link className="not-found-link" href="/logement-etudiant-france-maroc">Logement étudiant France →</Link>
      </div>
      <small>Service privé indépendant · Non affilié à Campus France · Casablanca, Maroc</small>
      <a className="not-found-whatsapp" href={whatsappLink("Bonjour Cap Élan, je cherchais une information sur votre site et je n’ai pas trouvé la page.")} target="_blank" rel="noreferrer">Une question ? Écrivez-nous sur WhatsApp →</a>
    </main>
  );
}
