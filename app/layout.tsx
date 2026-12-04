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
    "Jouw IT in Overijssel, Gelderland en Noord-Brabant: beheer en verbetering van bestaande websites, onafhankelijk Microsoft 365 & Azure advies en computerhulp (€ 45/uur, no cure no pay). Ook 's avonds en in het weekend.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title:
      "Jouw IT | Websitebeheer & Verbetering, M365/Azure Advies & Computerhulp",
    description:
      "Bestaande websites beheren en verbeteren (onderhoud, snelheid, SEO), onafhankelijk Microsoft 365 & Azure advies en computerhulp (€ 45/uur) in Overijssel, Gelderland en Noord-Brabant.",
    url: "https://jouwit.nl",
    siteName: "Jouw IT",
    locale: "nl_NL",
    type: "website",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://jouwit.nl/#organization",
  name: "Jouw IT",
  url: "https://jouwit.nl",
  logo: "https://jouwit.nl/logo-jouw-it.png",
  email: "info@jouwit.nl",
  description:
    "IT-dienstverlener in Overijssel, Gelderland en Noord-Brabant voor het beheren en verbeteren van bestaande websites (onderhoud, snelheid, SEO & campagnes), onafhankelijk Microsoft 365 & Azure advies en computerhulp (€ 45/uur, no cure no pay).",
  priceRange: "€€",
  areaServed: [
    { "@type": "AdministrativeArea", name: "Overijssel" },
    { "@type": "AdministrativeArea", name: "Gelderland" },
    { "@type": "AdministrativeArea", name: "Noord-Brabant" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "18:00",
      closes: "23:59",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  knowsAbout: [
    "Websitebeheer en website-optimalisatie",
    "Technische SEO en vindbaarheid",
    "Onafhankelijk Microsoft 365 advies",
    "Onafhankelijk Azure advies",
    "Computerhulp en laptop opschonen",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Diensten van Jouw IT",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Websitebeheer, Verbetering & Vindbaarheid",
          url: "https://jouwit.nl/diensten/websites",
          description:
            "Technisch onderhoud, snelheidsoptimalisatie, SEO en ondersteuning voor bestaande websites (geen nieuwbouw).",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Onafhankelijk Microsoft 365 & Azure Advies",
          url: "https://jouwit.nl/diensten/zakelijk",
          description:
            "Onafhankelijke analyse, gerichte vragenlijst en adviesrapport voor M365 en Azure zonder eigen implementatie.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Computerhulp & Laptop Service",
          url: "https://jouwit.nl/diensten/computerhulp",
          description:
            "Laptop en pc opschonen, versnellen en hulp bij software, wifi en printers (€ 45/uur, no cure no pay).",
        },
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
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