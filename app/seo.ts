import type { Metadata } from "next";
import { headers } from "next/headers";
import { packOffers } from "./data/site";

export const SITE_NAME = "Cap Élan";
export const BUSINESS_NAME = "Cap Élan Conseil";
export const SITE_DESCRIPTION =
  "Accompagnement indépendant des étudiants au Maroc : orientation, dossier Campus France, candidatures, visa étudiant et préparation du départ en France.";
export const CONTENT_UPDATED = "2026-08-21";

export const indexablePages = [
  { path: "/", priority: "1.0", changeFrequency: "weekly" },
  { path: "/guide-campus-france-maroc", priority: "0.9", changeFrequency: "monthly" },
  { path: "/dossier-campus-france-maroc", priority: "0.8", changeFrequency: "monthly" },
  { path: "/visa-etudiant-france-maroc", priority: "0.8", changeFrequency: "monthly" },
  { path: "/logement-etudiant-france-maroc", priority: "0.8", changeFrequency: "monthly" },
] as const;

export const OG_IMAGE = {
  url: "/og-seo.png",
  width: 1731,
  height: 909,
  alt: "Cap Élan — accompagnement aux études en France depuis le Maroc",
} as const;

type GuideMetadataInput = {
  path: string;
  title: string;
  description: string;
  /** Open Graph / Twitter headline; defaults to `title`. */
  ogTitle?: string;
};

/**
 * Complete metadata for a guide page. Next.js merges metadata shallowly,
 * so each page must re-declare the full openGraph/twitter objects — this
 * helper keeps the image, locale and site name from being dropped.
 */
export function guideMetadata({ path, title, description, ogTitle }: GuideMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle ?? title,
      description,
      url: path,
      type: "article",
      locale: "fr_MA",
      siteName: SITE_NAME,
      publishedTime: CONTENT_UPDATED,
      modifiedTime: CONTENT_UPDATED,
      images: [{ ...OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}


function normalizeOrigin(hostValue: string | null, protocolValue: string | null) {
  const fallbackHost = "localhost:3000";
  const host = hostValue && /^[a-z0-9.-]+(?::\d+)?$/i.test(hostValue) ? hostValue : fallbackHost;
  const protocol = protocolValue === "http" || protocolValue === "https"
    ? protocolValue
    : host.startsWith("localhost")
      ? "http"
      : "https";

  return `${protocol}://${host}`;
}

export async function getSiteOrigin() {
  const requestHeaders = await headers();
  return normalizeOrigin(
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host"),
    requestHeaders.get("x-forwarded-proto"),
  );
}

export function getRequestOrigin(request: Request) {
  const url = new URL(request.url);
  return normalizeOrigin(
    request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host,
    request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", ""),
  );
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function organizationJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${origin}/#organization`,
        name: BUSINESS_NAME,
        alternateName: SITE_NAME,
        url: `${origin}/`,
        description: SITE_DESCRIPTION,
        telephone: "+212606602326",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+212606602326",
          contactType: "customer service",
          areaServed: "MA",
          availableLanguage: ["French", "Arabic"],
        },
        areaServed: {
          "@type": "Country",
          name: "Maroc",
        },
        foundingLocation: {
          "@type": "Place",
          name: "Casablanca, Maroc",
        },
        knowsAbout: [
          "Orientation académique",
          "Études en France",
          "Campus France Maroc",
          "Candidatures dans l’enseignement supérieur français",
          "Préparation administrative au visa étudiant",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: `${origin}/`,
        name: SITE_NAME,
        alternateName: BUSINESS_NAME,
        inLanguage: "fr-MA",
        publisher: { "@id": `${origin}/#organization` },
      },
      {
        "@type": "Service",
        "@id": `${origin}/#service`,
        name: "Accompagnement aux études en France depuis le Maroc",
        serviceType: "Conseil en orientation et accompagnement administratif",
        description: SITE_DESCRIPTION,
        provider: { "@id": `${origin}/#organization` },
        areaServed: { "@type": "Country", name: "Maroc" },
        audience: { "@type": "EducationalAudience", educationalRole: "student" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Accompagnements Cap Élan",
          itemListElement: packOffers.map((offer) => ({
            "@type": "Offer",
            price: offer.price,
            priceCurrency: "MAD",
            itemOffered: {
              "@type": "Service",
              name: `Pack ${offer.name}`,
              description: offer.detail,
            },
          })),
        },
      },
    ],
  };
}
