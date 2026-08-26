import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  getSiteOrigin,
  OG_IMAGE,
  organizationJsonLd,
  serializeJsonLd,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "./seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = await getSiteOrigin();

  return {
    metadataBase: new URL(baseUrl),
    applicationName: SITE_NAME,
    title: {
      default: "Accompagnement Campus France au Maroc | Cap Élan",
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    alternates: { canonical: "/" },
    category: "education",
    referrer: "origin-when-cross-origin",
    formatDetection: { address: false, email: false, telephone: false },
    icons: { icon: "/favicon.svg" },
    manifest: "/site.webmanifest",
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: "Accompagnement Campus France au Maroc | Cap Élan",
      description: SITE_DESCRIPTION,
      type: "website",
      locale: "fr_MA",
      url: "/",
      siteName: SITE_NAME,
      images: [{ ...OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Accompagnement Campus France au Maroc | Cap Élan",
      description: SITE_DESCRIPTION,
      images: [OG_IMAGE.url],
    },
    other: {
      "geo.region": "MA-CAS",
      "geo.placename": "Casablanca",
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const origin = await getSiteOrigin();
  const beaconToken = process.env.CF_BEACON_TOKEN;

  return (
    <html lang="fr-MA">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {beaconToken ? (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: beaconToken })}
          />
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd(origin)) }}
        />
        {children}
      </body>
    </html>
  );
}
