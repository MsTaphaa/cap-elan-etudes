"use client";

import { useEffect, useMemo, useState } from "react";

type ProcedureTrack = {
  id: string;
  name: string;
  badge: string;
  description: string;
  currentPhase: string;
  deadline?: string;
  deadlineLabel: string;
};

const CONNECTED_PROGRAMS_DEADLINE = "2026-11-15T23:59:59+01:00";

const tracks: ProcedureTrack[] = [
  {
    id: "dap-blanche",
    name: "Licence 1, PASS & L.AS (DAP blanche)",
    badge: "DAP blanche",
    deadline: CONNECTED_PROGRAMS_DEADLINE,
    deadlineLabel: "15 novembre 2026 à 23 h 59 (heure marocaine)",
    description: "Candidatures en 1re année de licence, PASS ou L.AS via la plateforme Études en France.",
    currentPhase: "Préparer les pièces, la certification de français et trois choix cohérents avant l’ouverture du 1er octobre.",
  },
  {
    id: "dap-jaune",
    name: "Écoles nationales d’architecture (DAP jaune)",
    badge: "DAP jaune",
    deadline: CONNECTED_PROGRAMS_DEADLINE,
    deadlineLabel: "15 novembre 2026 à 23 h 59 (heure marocaine)",
    description: "Candidatures en école nationale supérieure d’architecture, de la 1re année au master.",
    currentPhase: "Préparer le dossier académique et vérifier les exigences propres à chaque école avant l’ouverture du 1er octobre.",
  },
  {
    id: "hors-dap",
    name: "L2, L3, licence pro, M1, M2 et formations connectées",
    badge: "Formations connectées",
    deadline: CONNECTED_PROGRAMS_DEADLINE,
    deadlineLabel: "15 novembre 2026 à 23 h 59 (heure marocaine)",
    description: "Candidatures auprès des universités et autres établissements connectés à Études en France.",
    currentPhase: "Vérifier les prérequis, les éventuelles procédures parallèles et préparer jusqu’à sept vœux cohérents.",
  },
  {
    id: "je-suis-accepte",
    name: "Admission déjà obtenue (« Je suis accepté »)",
    badge: "Pré-consulaire",
    deadlineLabel: "Calendrier lié à votre admission et à votre date d’arrivée",
    description: "Procédure pré-consulaire pour les étudiants ayant déjà obtenu une admission ou une pré-inscription.",
    currentPhase: "Suivre le calendrier affiché dans votre dossier et soumettre la procédure dans les trois mois précédant l’arrivée prévue.",
  },
];

const timelineSteps = [
  {
    period: "Avant le 1er oct.",
    title: "Projet & pièces",
    detail: "Vérifier le bon canal, les prérequis, la certification de français et les documents demandés.",
  },
  {
    period: "1er oct. — 15 nov.",
    title: "Saisie & dépôt",
    detail: "Compléter Études en France, sélectionner les formations connectées, soumettre et payer dans les délais.",
  },
  {
    period: "Après validation",
    title: "Entretien & suivi",
    detail: "Corriger le dossier si nécessaire, planifier l’entretien et suivre les réponses des établissements.",
  },
  {
    period: "Après admission",
    title: "Pré-consulaire",
    detail: "Confirmer le choix définitif, compléter « Je suis accepté » et attendre l’autorisation de rendez-vous.",
  },
  {
    period: "Avant le départ",
    title: "Visa & arrivée",
    detail: "Utiliser l’assistant France-Visas, préparer les justificatifs, le logement, la CVEC et l’installation.",
  },
];

export default function DeadlineCountdown() {
  const [selectedTrackId, setSelectedTrackId] = useState("dap-blanche");
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const updateNow = () => setNow(Date.now());
    updateNow();

    const timer = window.setInterval(updateNow, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedTrack = useMemo(
    () => tracks.find((track) => track.id === selectedTrackId) ?? tracks[0],
    [selectedTrackId],
  );

  const countdown = useMemo(() => {
    if (!selectedTrack.deadline || now === null) return null;

    const target = new Date(selectedTrack.deadline);
    const diff = Math.max(0, target.getTime() - now);

    return {
      closed: diff === 0,
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff % 86_400_000) / 3_600_000),
      minutes: Math.floor((diff % 3_600_000) / 60_000),
    };
  }, [selectedTrack, now]);

  return (
    <section className="deadline-section" id="calendrier-deadlines" aria-labelledby="deadline-title">
      <div className="deadline-container">
        <header className="deadline-header">
          <span className="deadline-badge">Campagne 2026 / 2027</span>
          <h2 id="deadline-title">Calendrier Campus France Maroc</h2>
          <p>
            Sélectionnez votre procédure pour consulter l’échéance officielle publiée pour la campagne en cours.
            Les dates ne sont jamais reconduites automatiquement d’une année à l’autre.
          </p>
        </header>

        <div className="track-tabs" role="group" aria-label="Choisir une procédure Campus France">
          {tracks.map((track) => (
            <button
              key={track.id}
              type="button"
              aria-pressed={selectedTrackId === track.id}
              className={`track-tab-btn ${selectedTrackId === track.id ? "active" : ""}`}
              onClick={() => setSelectedTrackId(track.id)}
            >
              <span className="track-badge-mini">{track.badge}</span>
              <strong className="track-tab-name">{track.name}</strong>
            </button>
          ))}
        </div>

        <div className="countdown-card">
          <div className="countdown-info">
            <div className="countdown-status-indicator">
              <span className="pulsing-dot" aria-hidden="true" />
              <span>
                {selectedTrack.deadline ? "Date limite publiée : " : "Échéance : "}
                <strong>{selectedTrack.deadlineLabel}</strong>
              </span>
            </div>
            <h3>{selectedTrack.name}</h3>
            <p className="track-desc">{selectedTrack.description}</p>
            <div className="current-phase-box">
              <small>À préparer maintenant</small>
              <strong>{selectedTrack.currentPhase}</strong>
            </div>
          </div>

          {selectedTrack.deadline && now === null ? (
            <div className="countdown-closed" role="status">Calcul du temps restant...</div>
          ) : countdown ? (
            countdown.closed ? (
              <div className="countdown-closed" role="status">Échéance clôturée</div>
            ) : (
              <div
                className="countdown-timer"
                aria-label={`${countdown.days} jours, ${countdown.hours} heures et ${countdown.minutes} minutes restantes`}
              >
                <div className="timer-unit">
                  <span className="timer-val">{String(countdown.days).padStart(2, "0")}</span>
                  <span className="timer-label">Jours</span>
                </div>
                <span className="timer-sep" aria-hidden="true">:</span>
                <div className="timer-unit">
                  <span className="timer-val">{String(countdown.hours).padStart(2, "0")}</span>
                  <span className="timer-label">Heures</span>
                </div>
                <span className="timer-sep" aria-hidden="true">:</span>
                <div className="timer-unit">
                  <span className="timer-val">{String(countdown.minutes).padStart(2, "0")}</span>
                  <span className="timer-label">Minutes</span>
                </div>
              </div>
            )
          ) : (
            <div className="countdown-closed">Consultez votre calendrier personnalisé</div>
          )}
        </div>

        <div className="deadline-source-note">
          <p>Dernière vérification : 21 août 2026.</p>
          <a
            href="https://www.maroc.campusfrance.org/calendrier-de-la-procedure-de-candidature-20262027"
            target="_blank"
            rel="noreferrer"
          >
            Vérifier le calendrier officiel <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="master-timeline">
          <h3>Les cinq étapes clés du parcours</h3>
          <div className="timeline-grid">
            {timelineSteps.map((step, index) => (
              <article className="timeline-card" key={step.title}>
                <div className="timeline-number">0{index + 1}</div>
                <span className="timeline-period">{step.period}</span>
                <h4>{step.title}</h4>
                <p>{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
