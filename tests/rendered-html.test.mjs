import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost:3000${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Cap Elan pricing section", async () => {
  const response = await render();
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(response.headers.get("permissions-policy"), "camera=(), microphone=(), geolocation=()");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Accompagnement Campus France au Maroc \| Cap Élan<\/title>/i);
  assert.match(html, /Pack<\/span><h3>Essentiel<\/h3>/);
  assert.match(html, /Pack<\/span><h3>Sérénité<\/h3>/);
  assert.match(html, /Pack<\/span><h3>Excellence VIP<\/h3>/);
  assert.match(html, /<strong>900<\/strong><span>MAD/);
  assert.match(html, /<strong>1 500<\/strong><span>MAD/);
  assert.match(html, /<strong>2 500<\/strong><span>MAD/);
  assert.match(html, /<b>1 200 MAD<\/b>/);
  assert.doesNotMatch(html, /Documents à votre charge|Création des documents incluse/);
  assert.match(html, /Les frais officiels Campus France, visa, banque et établissements ne sont pas inclus/);
  assert.match(html, /wa\.me\/212606602326/);
  assert.doesNotMatch(html, /<strong>4 500<\/strong>|<strong>8 000<\/strong>/);
});

test("renders complete SEO metadata, structured data, and internal guide links", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /<html lang="fr-MA">/i);
  assert.match(html, /rel="canonical" href="http:\/\/localhost:3000"/i);
  assert.match(html, /name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"/i);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /Accompagnement aux études en France depuis le Maroc/i);
  assert.match(html, /href="\/guide-campus-france-maroc"/i);
  assert.match(html, /href="\/dossier-campus-france-maroc"/i);
  assert.match(html, /href="\/visa-etudiant-france-maroc"/i);
  assert.match(html, /href="\/logement-etudiant-france-maroc"/i);
  assert.match(html, /service privé indépendant, non affilié et non accrédité/i);
});

test("serves crawlable guide pages with unique titles and canonical URLs", async () => {
  const response = await render("/guide-campus-france-maroc");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /<title>Campus France Maroc : procédure et étapes 2026 \| Cap Élan<\/title>/i);
  assert.match(html, /rel="canonical" href="http:\/\/localhost:3000\/guide-campus-france-maroc"/i);
  assert.match(html, /Campus France Maroc : procédure Études en France, étape par étape/i);
  assert.match(html, /BreadcrumbList/i);
});

test("renders the housing guide with unique SEO metadata and official sources", async () => {
  const response = await render("/logement-etudiant-france-maroc");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /<title>Logement étudiant France : options et démarches depuis le Maroc \| Cap Élan<\/title>/i);
  assert.match(html, /rel="canonical" href="http:\/\/localhost:3000\/logement-etudiant-france-maroc"/i);
  assert.match(html, /BreadcrumbList/i);
  assert.match(html, /https:\/\/www\.crous\.fr\//);
  assert.match(html, /https:\/\/www\.visale\.fr\//);
});
test("emits FAQPage rich-result data and enriched article markup on every guide", async () => {
  const responses = await Promise.all([
    render("/guide-campus-france-maroc"),
    render("/dossier-campus-france-maroc"),
    render("/visa-etudiant-france-maroc"),
    render("/logement-etudiant-france-maroc"),
  ]);
  for (const response of responses) {
    assert.equal(response.status, 200);
  }
  const texts = await Promise.all(responses.map((r) => r.text()));
  const [guideHtml, , visaHtml, logementHtml] = texts;

  // Per-page metadata must not drop the shared social image (Next.js shallow-merge fix)
  assert.match(guideHtml, /property="og:image"/);
  assert.match(guideHtml, /content="[^"]*\/og-seo\.png/);
  assert.match(guideHtml, /property="article:published_time"/);
  assert.match(guideHtml, /name="twitter:card" content="summary_large_image"/);

  // FAQPage structured data mirrors the visible questions
  assert.match(guideHtml, /"FAQPage"/);
  assert.match(visaHtml, /"FAQPage"/);
  assert.match(logementHtml, /"FAQPage"/);
  assert.match(guideHtml, /Campus France est-il obligatoire pour toutes les candidatures \?/);
  assert.match(logementHtml, /Peut-on réserver un logement depuis le Maroc \?/);

  // Article schema cites the official sources listed on the page
  assert.match(guideHtml, /"citation":/);
  assert.match(guideHtml, /"CreativeWork"/);
  assert.match(guideHtml, /maroc\.campusfrance\.org/);
});



test("shows anonymized testimonials with a no-guarantee disclaimer", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /id="temoignages"/);
  assert.match(html, /Des parcours qui avancent\./);
  assert.match(html, /Retours d’expérience individuels : chaque dossier est différent et aucun résultat n’est garanti\./);
});

test("returns a branded 404 page for unknown routes", async () => {
  const response = await render("/page-inexistante");
  assert.equal(response.status, 404);

  const html = await response.text();
  assert.match(html, /Cette page n’existe pas/);
  assert.match(html, /href="\/guide-campus-france-maroc"/i);
});

test("publishes robots.txt and an XML sitemap", async () => {
  const [robotsResponse, sitemapResponse] = await Promise.all([
    render("/robots.txt"),
    render("/sitemap.xml"),
  ]);
  assert.equal(robotsResponse.status, 200);
  assert.equal(sitemapResponse.status, 200);

  const [robots, sitemap] = await Promise.all([robotsResponse.text(), sitemapResponse.text()]);
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Sitemap: http:\/\/localhost:3000\/sitemap.xml/);
  assert.match(sitemap, /<loc>http:\/\/localhost:3000\/guide-campus-france-maroc<\/loc>/);
  assert.match(sitemap, /<loc>http:\/\/localhost:3000\/dossier-campus-france-maroc<\/loc>/);
  assert.match(sitemap, /<loc>http:\/\/localhost:3000\/visa-etudiant-france-maroc<\/loc>/);
  assert.match(sitemap, /<loc>http:\/\/localhost:3000\/logement-etudiant-france-maroc<\/loc>/);
});

test("keeps the reduced prices and transparency note in source", async () => {
  const [page, dataFile, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/data/site.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(dataFile, /price: "900"/);
  assert.match(dataFile, /price: "1 500"/);
  assert.match(dataFile, /price: "2 500"/);
  assert.doesNotMatch(dataFile, /offer-scope|scope:/);
  assert.doesNotMatch(dataFile, /price: "4 500"|price: "8 000"/);
  assert.match(page, /<b>1 200 MAD<\/b>/);
  assert.match(page, /className="official-fees-note"/);
  assert.match(page, /className="offer-grid"/);
  assert.doesNotMatch(page, /className="offers-grid"/);
  assert.match(page, /\{offer\.detail\}/);
  assert.match(css, /\.official-fees-note\s*\{/);
});

test("renders the Budget Simulator and Deadline Countdown with verified 2026/27 figures", async () => {
  const [simulator, countdown, page] = await Promise.all([
    readFile(new URL("../app/components/BudgetSimulator.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/DeadlineCountdown.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<BudgetSimulator \/>/);
  assert.match(page, /<DeadlineCountdown \/>/);
  assert.match(simulator, /877\.5/);
  assert.match(simulator, /1900/);
  assert.match(simulator, /priceEur: 2902/);
  assert.match(simulator, /priceEur: 3950/);
  assert.match(simulator, /includeTcf \? 1900 : 0/);
  assert.match(simulator, /Le loyer courant n’est donc pas ajouté une seconde fois/);
  assert.doesNotMatch(simulator, /rentDepositEur \+ monthlyRentEur/);
  assert.match(simulator, /const cvecEur = 105/);
  assert.match(simulator, /tlscontactServiceFeeMad = 258/);
  assert.match(simulator, /Simulateur de budget/);
  assert.match(countdown, /DAP blanche/);
  assert.match(countdown, /DAP jaune/);
  assert.match(countdown, /Formations connectées/);
  assert.match(countdown, /2026-11-15T23:59:59\+01:00/);
  assert.match(countdown, /15 novembre 2026 à 23 h 59/);
  assert.match(countdown, /calendrier-de-la-procedure-de-candidature-20262027/);
  assert.match(countdown, /useState<number \| null>\(null\)/);
  assert.match(countdown, /Calcul du temps restant\.\.\./);
  assert.doesNotMatch(countdown, /useState<Date>\(\(\) => new Date\(\)\)/);
  assert.doesNotMatch(countdown, /15 Décembre|15 Janvier|31 Juillet/);
  assert.match(page, /vérifiées le 21 août 2026/);
  assert.doesNotMatch(page, /vérifiées le 12 août 2026/);
});

test("validates diagnostic lead submissions and degrades gracefully without webhook", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  const { default: worker } = await import(workerUrl.href);
  const env = {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  };
  const ctx = {
    waitUntil() {},
    passThroughOnException() {},
  };
  const postLead = (body) => new Request("http://localhost:3000/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
  });

  const invalid = await worker.fetch(postLead(JSON.stringify({ stage: "unexpected", choicesReady: "yes", visa: "no", recommendation: "Essentiel" })), env, ctx);
  assert.equal(invalid.status, 400);

  const malformed = await worker.fetch(postLead("not json"), env, ctx);
  assert.equal(malformed.status, 400);

  const valid = await worker.fetch(postLead(JSON.stringify({ stage: "starting", choicesReady: "yes", visa: "no", recommendation: "Sérénité" })), env, ctx);
  assert.equal(valid.status, 200);
  assert.deepEqual(await valid.json(), { ok: true });
});
