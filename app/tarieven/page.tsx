import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Tarieven Computerhulp aan Huis: € 45/uur (Geen Voorrijkosten Almelo e.o.) | Jouw IT",
  description:
    "Direct heldere tarieven: computerhulp aan huis voor € 45/uur (min. 30 min, no cure no pay, € 0 voorrijkosten in Almelo e.o.). Websitebeheer vanaf € 399. Bekijk alle prijzen.",
};

const offerCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Tarieven Jouw IT",
  url: "https://jouwit.nl/tarieven",
  itemListElement: [
    {
      "@type": "Offer",
      name: "Computerhulp & Laptop Service (Particulier)",
      price: "45.00",
      priceCurrency: "EUR",
      description:
        "€ 45 per uur incl. btw (minimale afname 30 minuten). No cure, no pay op softwareproblemen. Geen voorrijkosten in Almelo en omstreken.",
    },
    {
      "@type": "Offer",
      name: "Onafhankelijk Microsoft 365 & Azure Advies (Zakelijk)",
      description:
        "Prijs op aanvraag (vrijblijvende offerte op maat) voor onafhankelijke analyse, vragenlijst en concreet adviesrapport voor Microsoft 365 en Azure.",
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
        "Vanaf € 399 excl. btw voor technisch onderhoud, snelheidsoptimalisatie en vindbaarheid van bestaande websites.",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Hoe werkt de minimale afname van 30 minuten bij particulieren?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Voor particuliere computerhulp geldt een minimale afname van 30 minuten (€ 22,50 incl. btw). Duurt een klus langer dan een half uur, dan rekenen we daarna per kwartier (€ 11,25) af.",
      },
    },
    {
      "@type": "Question",
      name: "Waar gelden geen voorrijkosten?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In Almelo en omstreken rekenen wij geen voorrijkosten. Woon of werk je verder weg in Overijssel, Gelderland of Noord-Brabant, dan kijken we eerst of we je direct op afstand kunnen helpen of spreken we vooraf een heldere reiskostenvergoeding af.",
      },
    },
    {
      "@type": "Question",
      name: "Hoe komt een offerte voor zakelijk M365 & Azure advies tot stand?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Elke bedrijfsomgeving verschilt in omvang, aantal gebruikers en vraagstukken. Na een korte kennismaking waarin je jouw situatie toelicht, ontvang je een vrijblijvende offerte met een vaste prijsopgave voor de analyse en het adviesrapport.",
      },
    },
  ],
};

export default function TarievenPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(offerCatalogSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://jouwit.nl" },
          { name: "Tarieven", url: "https://jouwit.nl/tarieven" },
        ]}
      />

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            TRANSPARANTE TARIEVEN • GEEN VERBORGEN KOSTEN
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Duidelijke afspraken vooraf. Je weet precies waar je aan toe bent.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Of het nu gaat om snelle computerhulp aan huis, onafhankelijk
            Microsoft 365 &amp; Azure advies op offertebasis of het verbeteren
            van je bestaande website in Overijssel, Gelderland en Noord-Brabant:
            bij Jouw IT reken je op heldere afspraken zonder kleine lettertjes.
          </p>
        </div>
      </section>

      {/* PRIJZENKAARTEN */}
      <section className="relative -mt-12 pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* KAART 1: PARTICULIER */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
                    Particulier
                  </span>
                  <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    No cure, no pay
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-slate-900">
                  Computerhulp &amp; Laptop Service
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Snelle hulp bij een trage laptop, Windows-problemen, wifi,
                  e-mail en printers — aan huis of op afstand.
                </p>

                <div className="mt-6 border-y border-slate-100 py-5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                      € 45
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      / uur (incl. btw)
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    Minimale afname 30 minuten (€ 22,50)
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-600">✓</span>
                    <span>
                      <strong>Geen voorrijkosten</strong> in Almelo en
                      omstreken
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-600">✓</span>
                    <span>
                      <strong>No cure, no pay</strong> op softwareproblemen
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-600">✓</span>
                    <span>
                      Minimale afname slechts <strong>30 minuten</strong>,
                      daarna per kwartier
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-600">✓</span>
                    <span>
                      Ook &apos;s avonds (18:00–00:00) en in het weekend
                      (08:00–18:00)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href="/#contact"
                  className="block w-full rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-center text-sm font-semibold text-slate-900 transition hover:border-blue-600 hover:text-blue-700"
                >
                  Computerhulp aanvragen →
                </a>
              </div>
            </div>

            {/* KAART 2: ZAKELIJK ADVIES (UITGELICHT) */}
            <div className="relative flex flex-col justify-between rounded-3xl border-2 border-blue-600 bg-slate-950 p-8 text-white shadow-2xl shadow-blue-950/20">
              <div className="absolute -top-3.5 right-6 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow">
                Onafhankelijk
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-blue-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
                    Zakelijk Advies
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-white">
                  Microsoft 365 &amp; Azure Advies
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Objectieve doorlichting van je cloudomgeving, licenties en
                  beveiliging — zonder eigen implementatiebelang.
                </p>

                <div className="mt-6 border-y border-white/10 py-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold tracking-tight text-white">
                      Prijs op aanvraag
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-blue-300">
                    Vrijblijvende offerte op maat (excl. btw)
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm text-slate-200">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-400">✓</span>
                    <span>
                      Onafhankelijke analyse van M365-licenties, kosten en
                      inrichting
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-400">✓</span>
                    <span>
                      Gerichte vragenlijst voor jouw huidige of nieuwe
                      ICT-leverancier
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-400">✓</span>
                    <span>
                      Concreet en begrijpelijk adviesrapport zonder vakjargon
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-400">✓</span>
                    <span>
                      Geen koppelverkoop: wij voeren zelf geen migraties uit
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href="/#contact"
                  className="block w-full rounded-xl bg-blue-600 px-5 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                >
                  Vrijblijvende offerte aanvragen →
                </a>
              </div>
            </div>

            {/* KAART 3: WEBSITEBEHEER */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
                    Bestaande Websites
                  </span>
                  <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    Geen nieuwbouw
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-slate-900">
                  Websitebeheer &amp; Optimalisatie
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Haal meer snelheid, veiligheid en Google-vindbaarheid uit je
                  bestaande website zonder dure herbouw.
                </p>

                <div className="mt-6 border-y border-slate-100 py-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-slate-500">
                      Vanaf
                    </span>
                    <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                      € 399
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      (excl. btw)
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    Afhankelijk van omvang en gewenst onderhoudsniveau
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-600">✓</span>
                    <span>
                      Technisch onderhoud, plug-in updates en veilige back-ups
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-600">✓</span>
                    <span>
                      Snelheidsoptimalisatie en verbetering van Core Web Vitals
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-600">✓</span>
                    <span>
                      Technische SEO, AEO en regionale vindbaarheid
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-bold text-blue-600">✓</span>
                    <span>
                      Tekstwijzigingen en ondersteuning bij online campagnes
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href="/#contact"
                  className="block w-full rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-center text-sm font-semibold text-slate-900 transition hover:border-blue-600 hover:text-blue-700"
                >
                  Vraag website-check aan →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERZICHTSTABEL VOORWAARDEN */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Heldere spelregels
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Alle tarieven en voorwaarden op een rij
            </h2>
            <p className="mt-3 text-slate-600">
              Geen verrassingen achteraf: we stemmen vooraf duidelijk af wat we
              gaan doen en wat de kosten zijn.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">Dienst</th>
                  <th className="px-5 py-4 font-semibold">Tarief</th>
                  <th className="px-5 py-4 font-semibold">
                    Belangrijkste voorwaarden
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    Particuliere computerhulp
                  </td>
                  <td className="px-5 py-4 font-semibold text-blue-700">
                    € 45 / uur (incl. btw)
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    Minimale afname 30 min (€ 22,50), daarna per 15 min. No
                    cure, no pay op softwareproblemen.
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    Voorrijkosten
                  </td>
                  <td className="px-5 py-4 font-semibold text-emerald-700">
                    € 0 in Almelo e.o.
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    Geen voorrijkosten in Almelo en omstreken. Buiten deze
                    regio in overleg of voordelig op afstand.
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    Zakelijk M365 &amp; Azure advies
                  </td>
                  <td className="px-5 py-4 font-semibold text-blue-700">
                    Prijs op aanvraag (offerte)
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    Vrijblijvende offerte op maat voor onafhankelijke analyse,
                    vragenlijst en adviesrapport. Geen eigen implementatie.
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    Websitebeheer &amp; optimalisatie
                  </td>
                  <td className="px-5 py-4 font-semibold text-blue-700">
                    Vanaf € 399 (excl. btw)
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    Voor bestaande websites (onderhoud, snelheid, SEO). Geen
                    nieuwbouw.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl space-y-12 px-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Veelgestelde vragen over onze tarieven
            </h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Hoe werkt de minimale afname van 30 minuten bij particulieren?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Voor particuliere computerhulp geldt een minimale afname van
                  30 minuten (€ 22,50 incl. btw). Duurt een klus langer dan een
                  half uur, dan rekenen we daarna per kwartier (€ 11,25) af.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Waar gelden geen voorrijkosten?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  In <strong>Almelo en omstreken</strong> rekenen wij geen
                  voorrijkosten. Woon of werk je verder weg in Overijssel,
                  Gelderland of Noord-Brabant, dan kijken we eerst of we je
                  direct op afstand kunnen helpen of spreken we vooraf een
                  heldere reiskostenvergoeding af.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Hoe komt een offerte voor zakelijk M365 &amp; Azure advies tot
                  stand?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Elke bedrijfsomgeving verschilt in omvang, aantal gebruikers
                  en vraagstukken. Na een korte kennismaking waarin je jouw
                  situatie toelicht, ontvang je een vrijblijvende offerte met
                  een vaste prijsopgave voor de analyse en het adviesrapport.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">
              Vrijblijvend een offerte of prijsindicatie ontvangen?
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              Stuur kort je vraag door. Je krijgt een eerlijk en helder
              voorstel voordat we aan de slag gaan.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Vraag offerte of afspraak aan →
              </a>
              <a
                href="/diensten/websites"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Bekijk onze diensten
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}