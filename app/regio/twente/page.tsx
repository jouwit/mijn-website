import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "IT Beheer & Advies Twente, Almelo & Enschede | Websitebeheer, M365 & Computerhulp | Jouw IT",
  description:
    "Op zoek naar praktische IT-ondersteuning in Twente, Almelo, Enschede of elders in Overijssel? Jouw IT helpt met websitebeheer vanaf € 399, onafhankelijk Microsoft 365 & Azure advies en computerhulp (€ 45/uur, geen voorrijkosten in Almelo e.o.).",
};

const regionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "IT Beheer, Websitebeheer & Onafhankelijk IT-Advies in Twente en Overijssel",
  provider: {
    "@type": "ProfessionalService",
    name: "Jouw IT",
    url: "https://jouwit.nl",
    email: "info@jouwit.nl",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Overijssel" },
    { "@type": "Place", name: "Twente" },
    { "@type": "City", name: "Almelo" },
    { "@type": "City", name: "Enschede" },
    { "@type": "City", name: "Hengelo" },
    { "@type": "City", name: "Deventer" },
    { "@type": "City", name: "Zwolle" },
  ],
  description:
    "Beheer en verbetering van bestaande websites (vanaf € 399 excl. btw), onafhankelijk Microsoft 365 & Azure advies op offertebasis zonder eigen implementatiebelang en particuliere computerhulp (€ 45/uur incl. btw, min. 30 min, no cure no pay, geen voorrijkosten in Almelo e.o.).",
};

const regionalFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Welke IT-diensten levert Jouw IT in Twente, Almelo en Enschede?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Jouw IT verzorgt drie duidelijke diensten in Twente en heel Overijssel: (1) technisch onderhoud, snelheidsoptimalisatie en SEO van bestaande websites vanaf € 399 excl. btw, (2) onafhankelijk Microsoft 365 & Azure advies op offertebasis zonder eigen implementatiebelang, en (3) particuliere computerhulp aan huis of op afstand voor € 45 per uur incl. btw.",
      },
    },
    {
      "@type": "Question",
      name: "Rekent Jouw IT voorrijkosten in Almelo, Enschede en Twente?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In Almelo en omstreken rekenen wij geen voorrijkosten. Voor afspraken verderop in Twente — zoals Enschede, Hengelo of elders in Overijssel — kijken we eerst of we je direct op afstand kunnen helpen of stemmen we vooraf een heldere vergoeding af.",
      },
    },
    {
      "@type": "Question",
      name: "Waarom kiezen ondernemers in Twente voor onafhankelijk M365 & Azure advies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Veel bedrijven in Twente willen hun ICT-beheer of Microsoft 365-werkplekken uitbesteden, maar missen een objectieve second opinion. Omdat Jouw IT zelf geen licenties verkoopt en geen migraties uitvoert, krijg je een eerlijke doorlichting en een gerichte vragenlijst waarmee je elke uitvoerende ICT-partij scherp kunt beoordelen.",
      },
    },
  ],
};

export default function OverijsselRegioPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(regionalServiceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(regionalFaqSchema),
        }}
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://jouwit.nl" },
          { name: "Regio Overijssel", url: "https://jouwit.nl/regio/overijssel" },
        ]}
      />

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            REGIO OVERIJSSEL • TWENTE • ALMELO &amp; ENSCHEDE
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            IT-beheer, websiteoptimalisatie &amp; onafhankelijk advies in
            Twente en Overijssel.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Vanuit <strong>Almelo</strong> helpt Jouw IT ondernemers en
            particulieren in{" "}
            <a
              href="/regio/twente"
              className="font-semibold text-blue-300 underline hover:text-blue-200"
            >
              regio Twente (Almelo, Enschede, Hengelo &amp; Wierden)
            </a>{" "}
            en de rest van <strong>Overijssel</strong> met het onderhouden en
            versnellen van bestaande websites, onafhankelijk Microsoft 365 &amp;
            Azure advies en betrouwbare computerhulp aan huis.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Vrijblijvend kennismaken →
            </a>
            <a
              href="/tarieven"
              className="rounded-xl border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Bekijk tarieven
            </a>
          </div>
        </div>
      </section>

      {/* DIENSTEN IN TWENTE & OVERIJSSEL */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Lokaal betrokken • Korte lijnen
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Waarmee wij bedrijven en particulieren in Twente helpen
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Geen logge ticket-systemen of onduidelijke contracten, maar direct
              contact en heldere afspraken vooraf. Wij focussen bewust op drie
              specialismen waarin we het meeste verschil maken:
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {/* KAART 1: WEBSITEBEHEER */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div>
                <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
                  Vanaf € 399 (excl. btw)
                </span>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  Websitebeheer &amp; verbetering in Twente
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Heb je al een bedrijfswebsite, maar blijft het technisch
                  onderhoud, de laadsnelheid of de vindbaarheid in Almelo,
                  Enschede en Twente achter? Wij bouwen geen nieuwe websites,
                  maar halen aantoonbaar meer rendement uit je bestaande site.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li>✓ Updates, beveiliging en veilige back-ups</li>
                  <li>✓ Snelheidsoptimalisatie (mobiel &amp; desktop)</li>
                  <li>✓ Regionale SEO &amp; tekstverbetering</li>
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href="/diensten/websites"
                  className="font-semibold text-blue-700 hover:text-blue-800"
                >
                  Meer over websitebeheer →
                </a>
              </div>
            </div>

            {/* KAART 2: M365 & AZURE ADVIES */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div>
                <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
                  Offerte op maat
                </span>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  Onafhankelijk M365 &amp; Azure advies
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Wil je jouw ICT-beheer of Microsoft 365-werkplekken
                  uitbesteden aan een ICT-bedrijf in Twente of Enschede, of
                  twijfel je over je huidige licentiekosten? Wij lichten je
                  omgeving onafhankelijk door — zonder eigen implementatiebelang.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li>✓ Objectieve analyse van licenties en risico&apos;s</li>
                  <li>✓ Gerichte vragenlijst voor je ICT-leverancier</li>
                  <li>✓ Geen verkoop van licenties of migratietrajecten</li>
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href="/diensten/zakelijk"
                  className="font-semibold text-blue-700 hover:text-blue-800"
                >
                  Meer over zakelijk advies →
                </a>
              </div>
            </div>

            {/* KAART 3: COMPUTERHULP */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div>
                <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  € 45 / uur • No cure, no pay
                </span>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  Computerhulp aan huis in Almelo &amp; regio
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Trage laptop opschonen, Windows-updates oplossen, e-mail
                  instellen of wifi verbeteren. Minimale afname slechts 30
                  minuten (€ 22,50 incl. btw) en{" "}
                  <strong>geen voorrijkosten in Almelo en omstreken</strong>.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li>✓ Geen voorrijkosten in Almelo e.o.</li>
                  <li>✓ Ook &apos;s avonds en in het weekend beschikbaar</li>
                  <li>✓ Hulp aan huis of direct op afstand</li>
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href="/diensten/computerhulp"
                  className="font-semibold text-blue-700 hover:text-blue-800"
                >
                  Meer over computerhulp →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOKALE DEKKING TWENTE & OVERIJSSEL */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Werkgebied Overijssel
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 md:text-3xl">
              Actief in Twente, Salland en heel Overijssel
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Vanuit onze thuisbasis <strong>Almelo</strong> zijn we snel ter
              plaatse in heel{" "}
              <a
                href="/regio/twente"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Twente
              </a>{" "}
              — waaronder{" "}
              <strong>
                Almelo, Enschede, Hengelo, Borne, Wierden, Rijssen, Nijverdal,
                Oldenzaal en Tubbergen
              </strong>{" "}
              — en werken we regelmatig voor opdrachtgevers richting{" "}
              <strong>Deventer, Raalte en Zwolle</strong>. Veel werkzaamheden
              rond websitebeheer en Microsoft 365-advies voeren we bovendien
              efficiënt op afstand uit.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
              {[
                "Almelo (geen voorrijkosten)",
                "Enschede",
                "Hengelo",
                "Wierden",
                "Borne",
                "Rijssen-Holten",
                "Nijverdal",
                "Oldenzaal",
                "Tubbergen",
                "Deventer",
                "Zwolle",
              ].map((plaats) => (
                <span
                  key={plaats}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5"
                >
                  {plaats}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <a
                href="/regio/twente"
                className="inline-flex items-center text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Bekijk onze speciale pagina voor Twente, Almelo &amp; Enschede →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* REGIONALE FAQ + CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl space-y-12 px-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Veelgestelde vragen over IT-hulp &amp; beheer in Twente
            </h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Welke IT-diensten levert Jouw IT in Twente, Almelo en
                  Enschede?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Jouw IT verzorgt drie duidelijke diensten in Twente en heel
                  Overijssel: technisch onderhoud en SEO van bestaande websites
                  (vanaf € 399 excl. btw), onafhankelijk Microsoft 365 &amp;
                  Azure advies op offertebasis zonder eigen
                  implementatiebelang, en particuliere computerhulp aan huis of
                  op afstand voor € 45 per uur incl. btw.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Rekent Jouw IT voorrijkosten in Almelo, Enschede en Twente?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  In <strong>Almelo en omstreken</strong> rekenen wij geen
                  voorrijkosten. Voor afspraken verderop in Twente — zoals
                  Enschede, Hengelo of elders in Overijssel — kijken we eerst of
                  we je direct op afstand kunnen helpen of stemmen we vooraf een
                  heldere vergoeding af.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Waarom kiezen ondernemers in Twente voor onafhankelijk M365
                  &amp; Azure advies?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Veel bedrijven in Twente willen hun ICT-beheer of Microsoft
                  365-werkplekken uitbesteden, maar missen een objectieve second
                  opinion. Omdat Jouw IT zelf geen licenties verkoopt en geen
                  migraties uitvoert, krijg je een eerlijke doorlichting en een
                  gerichte vragenlijst waarmee je elke uitvoerende ICT-partij
                  scherp kunt beoordelen.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">
              Direct sparren over jouw website, M365-omgeving of computer?
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              Stuur kort je vraag door. We denken graag vrijblijvend met je mee
              in Almelo, Enschede, Twente en heel Overijssel.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Neem contact op →
              </a>
              <a
                href="/tarieven"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Bekijk alle tarieven
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}