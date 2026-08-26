"use client";

import { useMemo, useState } from "react";
import { packOffers, WHATSAPP_NUMBER } from "../data/site";

const EUR_TO_MAD = 10.85;

type CityOption = {
  id: string;
  name: string;
  rentBase: number; // in EUR
  note: string;
};

const cities: CityOption[] = [
  { id: "paris", name: "Paris & Île-de-France", rentBase: 750, note: "Loyer moyen studio 650–900 €/mois" },
  { id: "metropoles", name: "Grandes métropoles (Lyon, Marseille, Bordeaux, Toulouse, Lille)", rentBase: 550, note: "Loyer moyen 480–680 €/mois" },
  { id: "province", name: "Villes moyennes (Rennes, Poitiers, Nancy, Clermont, Montpellier)", rentBase: 420, note: "Loyer moyen 350–500 €/mois" },
];

type HousingType = {
  id: string;
  name: string;
  modifier: number; // in EUR
};

const housingTypes: HousingType[] = [
  { id: "private", name: "Studio ou appartement privé", modifier: 0 },
  { id: "coloc", name: "Colocation étudiante", modifier: -120 },
  { id: "crous", name: "Résidence universitaire / CROUS", modifier: -200 },
];

const capElanPacks = [
  { id: "none", name: "Sans accompagnement Cap Élan", priceMad: 0 },
  ...packOffers.map((offer) => ({
    id: offer.id,
    name: `Pack ${offer.name} (${offer.price} MAD)`,
    priceMad: offer.priceValue,
  })),
];

const tuitionOptions = [
  { id: "public-diff-licence", name: "Université publique — Licence (droits différenciés : 2 902 € / an)", priceEur: 2902 },
  { id: "public-diff-master", name: "Université publique — Master (droits différenciés : 3 950 € / an)", priceEur: 3950 },
  { id: "public-standard-licence", name: "Université publique — Licence (tarif national après exonération : 178 € / an)", priceEur: 178 },
  { id: "public-standard-master", name: "Université publique — Master (tarif national après exonération : 255 € / an)", priceEur: 255 },
  { id: "private", name: "École privée ou spécialisée (hypothèse indicative : 6 500 € / an)", priceEur: 6500 },
];


export default function BudgetSimulator() {
  const [selectedCityId, setSelectedCityId] = useState("metropoles");
  const [selectedHousingId, setSelectedHousingId] = useState("private");
  const [aviDurationMonths, setAviDurationMonths] = useState<10 | 12>(12);
  const [selectedPackId, setSelectedPackId] = useState("serenite");
  const [selectedTuitionId, setSelectedTuitionId] = useState("public-diff-licence");
  const [currency, setCurrency] = useState<"MAD" | "EUR">("MAD");
  const [includeTcf, setIncludeTcf] = useState(true);

  const calculations = useMemo(() => {
    const city = cities.find((c) => c.id === selectedCityId) ?? cities[0];
    const housing = housingTypes.find((h) => h.id === selectedHousingId) ?? housingTypes[0];
    const pack = capElanPacks.find((p) => p.id === selectedPackId) ?? capElanPacks[2];
    const tuition = tuitionOptions.find((t) => t.id === selectedTuitionId) ?? tuitionOptions[0];

    // 1. Frais au Maroc (officiels 2026)
    const campusFranceFeeMad = 1900;
    const tcfFeeMad = includeTcf ? 1900 : 0;
    const visaConsularFeeMad = Math.round(50 * EUR_TO_MAD);
    const tlscontactServiceFeeMad = 258;
    const totalProcedureMoroccoMad = campusFranceFeeMad + tcfFeeMad + visaConsularFeeMad + tlscontactServiceFeeMad + pack.priceMad;

    // 2. Ressources à justifier pour le visa (877,50 € / mois depuis le 1er août 2026)
    const aviMonthlyEur = 877.5;
    const totalAviEur = aviMonthlyEur * aviDurationMonths;
    const totalAviMad = Math.round(totalAviEur * EUR_TO_MAD);

    // 3. Frais ponctuels d’arrivée, hors dépenses courantes déjà couvertes par le budget de ressources
    const monthlyRentEur = Math.max(250, city.rentBase + housing.modifier);
    const rentDepositEur = monthlyRentEur;
    const cvecEur = 105;
    const flightTicketMad = 2200;
    const flightTicketEur = Math.round(flightTicketMad / EUR_TO_MAD);
    const arrivalCostsEur = rentDepositEur + cvecEur + tuition.priceEur + flightTicketEur;
    const arrivalCostsMad = Math.round(arrivalCostsEur * EUR_TO_MAD);

    const grandTotalMad = totalProcedureMoroccoMad + totalAviMad + arrivalCostsMad;
    const grandTotalEur = Math.round(grandTotalMad / EUR_TO_MAD);

    return {
      city,
      housing,
      pack,
      tuition,
      monthlyRentEur,
      totalProcedureMoroccoMad,
      totalProcedureMoroccoEur: Math.round(totalProcedureMoroccoMad / EUR_TO_MAD),
      totalAviEur,
      totalAviMad,
      aviMonthlyEur,
      arrivalCostsEur,
      arrivalCostsMad,
      grandTotalMad,
      grandTotalEur,
    };
  }, [selectedCityId, selectedHousingId, aviDurationMonths, selectedPackId, selectedTuitionId, includeTcf]);

  const formatAmount = (madValue: number, eurValue: number) => {
    if (currency === "EUR") {
      return `${new Intl.NumberFormat("fr-FR").format(eurValue)} €`;
    }
    return `${new Intl.NumberFormat("fr-MA").format(madValue)} MAD`;
  };

  const whatsappMessage = `Bonjour Cap Élan, j’ai utilisé votre simulateur de budget pour mes études en France :
- Ville visée : ${calculations.city.name}
- Type de logement : ${calculations.housing.name} (loyer estimé : ${calculations.monthlyRentEur} €/mois)
- Ressources à prévoir (${aviDurationMonths} mois à 877,50 €/mois) : ${calculations.totalAviEur} €
- Formule Cap Élan envisagée : ${calculations.pack.name}
- TCF TP : ${includeTcf ? "frais de 1 900 MAD inclus" : "non inclus (exemption ou autre certification)"}
- Budget total à mobiliser : ${new Intl.NumberFormat("fr-MA").format(calculations.grandTotalMad)} MAD (${new Intl.NumberFormat("fr-FR").format(calculations.grandTotalEur)} €)

Pouvez-vous m’accompagner pour structurer mon dossier et mes démarches ?`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="budget-simulator-section" id="simulateur-budget">
      <div className="budget-container">
        <header className="budget-header">
          <span className="budget-badge">Repères officiels 2026 / 2027</span>
          <h2>Simulateur de budget « Études en France »</h2>
          <p>
            Estimez le budget à mobiliser : démarches au Maroc, ressources à justifier pour le visa,
            droits d’inscription et frais ponctuels d’arrivée en France.
          </p>
        </header>

        <div className="budget-layout">
          {/* Controls Form */}
          <div className="budget-controls">
            <div className="control-group">
              <label htmlFor="sim-city">1. Ville ou région de vos études</label>
              <select
                id="sim-city"
                value={selectedCityId}
                onChange={(e) => setSelectedCityId(e.target.value)}
                className="budget-select"
              >
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name}
                  </option>
                ))}
              </select>
              <small className="control-hint">{calculations.city.note}</small>
            </div>

            <div className="control-group">
              <label htmlFor="sim-housing">2. Type de logement prévu</label>
              <select
                id="sim-housing"
                value={selectedHousingId}
                onChange={(e) => setSelectedHousingId(e.target.value)}
                className="budget-select"
              >
                {housingTypes.map((housing) => (
                  <option key={housing.id} value={housing.id}>
                    {housing.name}
                  </option>
                ))}
              </select>
              <small className="control-hint">
                Loyer estimé : <strong>{calculations.monthlyRentEur} € / mois</strong> (~ {Math.round(calculations.monthlyRentEur * EUR_TO_MAD)} MAD)
              </small>
            </div>

            <fieldset className="control-group budget-fieldset">
              <legend>3. Période de ressources à budgéter pour le visa</legend>
              <div className="budget-radio-row">
                <button
                  type="button"
                  aria-pressed={aviDurationMonths === 12}
                  className={`budget-pill-btn ${aviDurationMonths === 12 ? "active" : ""}`}
                  onClick={() => setAviDurationMonths(12)}
                >
                  12 mois (10 530 €) <span>Année complète</span>
                </button>
                <button
                  type="button"
                  aria-pressed={aviDurationMonths === 10}
                  className={`budget-pill-btn ${aviDurationMonths === 10 ? "active" : ""}`}
                  onClick={() => setAviDurationMonths(10)}
                >
                  10 mois (8 775 €) <span>Année universitaire</span>
                </button>
              </div>
              <small className="control-hint">
                France-Visas exige au moins <strong>877,50 € de ressources mensuelles</strong> pour les dossiers déposés depuis le 1er août 2026. La preuve et la période applicables dépendent de votre situation.
              </small>
            </fieldset>

            <div className="control-group">
              <label htmlFor="sim-tuition">4. Droits d’inscription de l’établissement</label>
              <select
                id="sim-tuition"
                value={selectedTuitionId}
                onChange={(e) => setSelectedTuitionId(e.target.value)}
                className="budget-select"
              >
                {tuitionOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
              <small className="control-hint" style={{ display: "block", marginTop: "4px", fontSize: "11px", color: "var(--muted, #666)" }}>
                Les montants 2026/27 varient selon le diplôme, le statut et l’établissement. Vérifiez toujours la décision d’exonération et le tarif de la formation choisie.
              </small>
            </div>

            <div className="control-group">
              <label htmlFor="sim-pack">5. Accompagnement Cap Élan</label>
              <select
                id="sim-pack"
                value={selectedPackId}
                onChange={(e) => setSelectedPackId(e.target.value)}
                className="budget-select"
              >
                {capElanPacks.map((pack) => (
                  <option key={pack.id} value={pack.id}>
                    {pack.name}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="control-group budget-fieldset">
              <legend>6. Certification de français TCF TP</legend>
              <div className="budget-radio-row">
                <button
                  type="button"
                  aria-pressed={includeTcf}
                  className={`budget-pill-btn ${includeTcf ? "active" : ""}`}
                  onClick={() => setIncludeTcf(true)}
                >
                  Inclure 1 900 MAD <span>TCF TP à passer</span>
                </button>
                <button
                  type="button"
                  aria-pressed={!includeTcf}
                  className={`budget-pill-btn ${!includeTcf ? "active" : ""}`}
                  onClick={() => setIncludeTcf(false)}
                >
                  Ne pas inclure <span>Exemption ou test déjà valide</span>
                </button>
              </div>
              <small className="control-hint">Sélectionnez « Ne pas inclure » uniquement si la formation accepte votre exemption ou une certification déjà obtenue.</small>
            </fieldset>
          </div>

          {/* Results Summary Card */}
          <div className="budget-results-card">
            <div className="results-card-header">
              <div>
                <span className="results-title">Budget total estimé</span>
                <p className="results-subtitle">Repère minimal à prévoir ou à pouvoir justifier pour la première année</p>
              </div>
              <div className="currency-toggle" role="group" aria-label="Devise">
                <button
                  type="button"
                  aria-pressed={currency === "MAD"}
                  className={currency === "MAD" ? "active" : ""}
                  onClick={() => setCurrency("MAD")}
                >
                  MAD
                </button>
                <button
                  type="button"
                  aria-pressed={currency === "EUR"}
                  className={currency === "EUR" ? "active" : ""}
                  onClick={() => setCurrency("EUR")}
                >
                  EUR (€)
                </button>
              </div>
            </div>

            <div className="grand-total-box">
              <div className="grand-total-amount">
                {formatAmount(calculations.grandTotalMad, calculations.grandTotalEur)}
              </div>
              <span className="grand-total-note">
                {currency === "MAD"
                  ? `Soit environ ${new Intl.NumberFormat("fr-FR").format(calculations.grandTotalEur)} € (taux estimé 1 € ≈ ${EUR_TO_MAD} MAD)`
                  : `Soit environ ${new Intl.NumberFormat("fr-MA").format(calculations.grandTotalMad)} MAD`}
              </span>
            </div>

            <div className="budget-breakdown-list">
              <div className="breakdown-item">
                <div className="breakdown-title">
                  <strong>1. Frais préalables au Maroc</strong>
                  <span>{formatAmount(calculations.totalProcedureMoroccoMad, calculations.totalProcedureMoroccoEur)}</span>
                </div>
                <ul>
                  <li>Campus France Maroc : 1 900 MAD (hypothèse incluse)</li>
                  <li>TCF TP : {includeTcf ? "1 900 MAD inclus" : "non inclus"}</li>
                  <li>Visa étudiant : 50 € + service TLScontact d’environ 258 MAD</li>
                  <li>Cap Élan ({calculations.pack.name}) : {calculations.pack.priceMad} MAD</li>
                </ul>
              </div>

              <div className="breakdown-item highlight">
                <div className="breakdown-title">
                  <strong>2. Ressources à justifier pour le visa</strong>
                  <span>
                    {currency === "MAD"
                      ? `${new Intl.NumberFormat("fr-MA").format(calculations.totalAviMad)} MAD`
                      : `${new Intl.NumberFormat("fr-FR").format(calculations.totalAviEur)} €`}
                  </span>
                </div>
                <p className="breakdown-desc">
                  {aviDurationMonths} mois × 877,50 €/mois. Il s’agit d’un budget de vie à pouvoir justifier, pas d’un montant versé à l’administration. Le loyer courant n’est donc pas ajouté une seconde fois. Ce seuil peut rester insuffisant dans une ville chère : prévoyez une marge et utilisez la liste personnalisée France-Visas pour connaître les preuves acceptées.
                </p>
              </div>

              <div className="breakdown-item">
                <div className="breakdown-title">
                  <strong>3. Frais ponctuels d’arrivée et de rentrée</strong>
                  <span>{formatAmount(calculations.arrivalCostsMad, calculations.arrivalCostsEur)}</span>
                </div>
                <ul>
                  <li>Dépôt de garantie estimé ({calculations.city.name.split(" ")[0]}) : ~ {calculations.monthlyRentEur} €</li>
                  <li>CVEC 2026/27 : 105 €</li>
                  <li>Billet d’avion estimé : ~ 200 €</li>
                  <li>Droits d’inscription sélectionnés : {calculations.tuition.priceEur} €</li>
                </ul>
              </div>
            </div>

            <div className="budget-cta-box">
              <a
                className="button button-primary budget-whatsapp-cta"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                Discuter de ce budget sur WhatsApp ↗
              </a>
              <span className="budget-disclaimer">
                Estimation indicative vérifiée le 21 août 2026. Les exemptions, le change, le logement, le transport et les tarifs propres à l’établissement peuvent modifier le total. Confirmez chaque montant avant paiement.
              </span>
              <span className="budget-sources">
                <a href="https://www.maroc.campusfrance.org/les-frais-de-dossier-campus-france" target="_blank" rel="noreferrer">Frais Campus France</a>
                <a href="https://www.france-visas.gouv.fr/web/france-visas/etudiant" target="_blank" rel="noreferrer">Visa étudiant</a>
                <a href="https://www.maroc.campusfrance.org/le-calendrier-des-certifications-ou-s-inscrire-c-est-combien" target="_blank" rel="noreferrer">TCF TP</a>
                <a href="https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-06/montant-des-droits-de-scolarit-au-titre-de-l-ann-e-universitaire-2026-2027---tablissements-publics-relevant-du-ministre-charg-de-l-enseignement-superi-40672.pdf" target="_blank" rel="noreferrer">Droits 2026/27</a>
                <a href="https://www.etudiant.gouv.fr/fr/cvec-une-contribution-pour-de-multiples-actions-3077" target="_blank" rel="noreferrer">CVEC 2026/27</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
