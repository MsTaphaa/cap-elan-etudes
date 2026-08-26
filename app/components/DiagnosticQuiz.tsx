"use client";

import { useMemo, useState } from "react";
import ArrowIcon from "./ArrowIcon";
import { whatsappLink } from "../data/site";

export default function DiagnosticQuiz() {
  const [stage, setStage] = useState<string | null>(null);
  const [choicesReady, setChoicesReady] = useState<string | null>(null);
  const [visa, setVisa] = useState<string | null>(null);
  const answeredCount = [stage, choicesReady, visa].filter(Boolean).length;

  const recommendation = useMemo(() => {
    if (!stage || !choicesReady || !visa) return null;
    if (visa === "yes") return { name: "Excellence VIP", note: "Vous avez besoin d’un suivi jusqu’au visa et au logement." };
    if (stage === "submitted") return { name: "Visa & logement", note: "Votre candidature est déjà déposée : concentrez-vous sur les démarches qui suivent l’admission." };
    if (choicesReady === "yes") return { name: "Sérénité", note: "Votre cap est défini : un suivi renforcé vous aidera à sécuriser le dossier et les échéances." };
    return { name: "Essentiel", note: "Commencez par une stratégie de formation et un dossier solidement structuré." };
  }, [stage, choicesReady, visa]);

  const diagnosticMessage = `Bonjour Cap Élan, je souhaite discuter de mon projet d’études en France.\n\nStade : ${stage}\nChoix de formations définis : ${choicesReady}\nVisa/logement : ${visa}\nAccompagnement suggéré : ${recommendation?.name ?? ""}\n\nPouvez-vous me conseiller et, si cette formule convient, m’envoyer les informations pour le virement bancaire ?`;

  function captureLead() {
    if (!recommendation || !stage || !choicesReady || !visa) return;
    void fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ stage, choicesReady, visa, recommendation: recommendation.name }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <form className="diagnostic-form" onSubmit={(event) => event.preventDefault()}>
      <div className="diagnostic-progress">
        <span>Votre progression</span>
        <strong>{answeredCount} / 3 réponses</strong>
      </div>
      <fieldset>
        <legend><span>01</span> Où en êtes-vous aujourd’hui ?</legend>
        <div className="choice-row">
          {[
            ["starting", "Je commence"],
            ["building", "Je prépare mon dossier"],
            ["submitted", "Dossier déjà soumis"],
          ].map(([value, label]) => (
            <label key={value} className={stage === value ? "choice selected" : "choice"}>
              <input type="radio" name="stage" value={value} checked={stage === value} onChange={() => setStage(value)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend><span>02</span> Vos choix de formations sont-ils déjà définis ?</legend>
        <div className="choice-row two">
          {[ ["yes", "Oui, ma liste est prête"], ["no", "Non, j’ai besoin de conseil"] ].map(([value, label]) => (
            <label key={value} className={choicesReady === value ? "choice selected" : "choice"}>
              <input type="radio" name="choices" value={value} checked={choicesReady === value} onChange={() => setChoicesReady(value)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend><span>03</span> Avez-vous besoin d’aide pour le visa et le logement ?</legend>
        <div className="choice-row two">
          {[ ["yes", "Oui"], ["no", "Non"] ].map(([value, label]) => (
            <label key={value} className={visa === value ? "choice selected" : "choice"}>
              <input type="radio" name="visa" value={value} checked={visa === value} onChange={() => setVisa(value)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {recommendation ? (
        <div className="result-card" aria-live="polite">
          <div><span>Notre recommandation</span><strong>Pack {recommendation.name}</strong><p>{recommendation.note}</p></div>
          <a className="button button-primary" href={whatsappLink(diagnosticMessage)} target="_blank" rel="noreferrer" onClick={captureLead}>Continuer sur WhatsApp <ArrowIcon /></a>
        </div>
      ) : (
        <div className="result-card result-card-pending" aria-live="polite">
          <div>
            <span>Votre recommandation</span>
            <strong>Répondez aux trois questions</strong>
            <p>Aucune formule n’est suggérée tant que le diagnostic n’est pas terminé.</p>
          </div>
        </div>
      )}
    </form>
  );
}
