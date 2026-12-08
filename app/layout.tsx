import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jouwit.nl"),
  title: {
    default:
      "Jouw IT | Websitebeheer & Verbetering, M365/Azure Advies & Computerhulp",
    template: "%s | Jouw IT",
  },
  description:
    "Praktische IT-ondersteuning in Overijssel (o.a. Twente, Almelo en Enschede), Gelderland en Noord-Brabant: beheer en verbetering van bestaande websites (vanaf € 399), onafhankelijk Microsoft 365 & Azure advies (offerte op maat) en computerhulp (€ 45/uur, min. 30 min, no cure no pay, geen voorrijkosten in Almelo e.o.).",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://jouwit.nl",
    siteName: "Jouw IT",
    title:
      "Jouw IT | Websitebeheer & Verbetering, M365/Azure Advies & Computerhulp",
    description:
      "Bestaande websites beheren en versnellen (vanaf € 399), onafhankelijk M365 & Azure advies (offerte op maat) en computerhulp (€ 45/uur, min. 30 min, geen voorrijkosten in Almelo e.o.) in Overijssel, Gelderland en Noord-Brabant.",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Jouw IT",
  url: "https://jouwit.nl",
  email: "info@jouwit.nl",
  areaServed: [
    { "@type": "AdministrativeArea", name: "Overijssel" },
    { "@type": "Place", name: "Twente" },
    { "@type": "City", name: "Almelo" },
    { "@type": "City", name: "Enschede" },
    { "@type": "AdministrativeArea", name: "Gelderland" },
    { "@type": "AdministrativeArea", name: "Noord-Brabant" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "18:00",
      closes: "00:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "IT-diensten Jouw IT",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Computerhulp & Laptop Service (Particulier)",
        price: "45.00",
        priceCurrency: "EUR",
        description:
          "Laptop en pc opschonen, versnellen en hulp bij software, wifi en printers (€ 45/uur incl. btw, minimale afname 30 minuten, no cure no pay op software, geen voorrijkosten in Almelo en omstreken).",
      },
      {
        "@type": "Offer",
        name: "Onafhankelijk Microsoft 365 & Azure Advies (Zakelijk)",
        description:
          "Prijs op aanvraag (offerte op maat) voor onafhankelijke analyse, vragenlijst en adviesrapport. Geen eigen implementatie of licentieverkoop.",
      },
      {
        "@type": "Offer",
        name: "Websitebeheer, Verbetering & SEO (Bestaande websites)",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: "399.00",
          priceCurrency: "EUR",
          valueAddedTaxIncluded: false,
        },
        description:
          "Vanaf € 399 excl. btw voor technisch onderhoud, snelheidsoptimalisatie en vindbaarheid van bestaande websites (geen nieuwbouw).",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* Google Tag / Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WB5Z5CK3"
          strategy="afterInteractive"
        />
        {/* GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-M2JE9C8MV2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M2JE9C8MV2');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}