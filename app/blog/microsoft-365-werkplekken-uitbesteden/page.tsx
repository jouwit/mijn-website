import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Microsoft 365 Werkplekken Uitbesteden? Checklist & Onafhankelijk Advies (2026) | Jouw IT",
  description:
    "Wil je Microsoft 365 werkplekken of beheer uitbesteden? Gebruik deze praktische checklist en lees waar ondernemers in Overijssel, Gelderland en Noord-Brabant onnodig te veel betalen.",
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Microsoft 365 werkplekken uitbesteden: zo bereid je het goed voor (2026)",
  description:
    "Praktische checklist en aandachtspunten voor ondernemers die Microsoft 365 werkplekken of beheer willen uitbesteden aan een ICT-leverancier.",
  datePublished: "2026-12-04",
  dateModified: "2026-12-08",
  author: {
    "@type": "Organization",
    name: "Jouw IT",
    url: "https://jouwit.nl",
  },
  publisher: {
    "@type": "Organization",
    name: "Jouw IT",
    logo: {
      "@type": "ImageObject",
      url: "https://jouwit.nl/logo-jouw-it.png",
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Waar moet je op letten bij het uitbesteden van Microsoft 365 werkplekken?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Let vooraf op de exacte verdeling van licentiekosten, eigendom en beheerrechten van je Microsoft 365-tenant, back-up van e-mail en SharePoint/OneDrive, opzegtermijnen en welke support wel of niet binnen het vaste maandbedrag valt.",
      },
    },
    {
      "@type": "Question",
      name: "Waarom eerst onafhankelijk advies voordat ik Microsoft 365 beheer uitbesteed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Een uitvoerende ICT-partij verkoopt vaak ook de licenties en het beheercontract. Jouw IT voert zelf geen implementaties uit en geeft een objectieve doorlichting en vragenlijst waarmee je offertes eerlijk vergelijkt en onnodige kosten voorkomt.",
      },
    },
    {
      "@type": "Question",
      name: "Wat kost onafhankelijk Microsoft 365 advies bij Jouw IT?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Onafhankelijk zakelijk advies voor Microsoft 365 en Azure wordt aangeboden op basis van een vrijblijvende offerte op maat (prijs op aanvraag), afgestemd op het aantal gebruikers en je concrete vraagstukken.",
      },
    },
  ],
};

const checklistItems = [
  {
    title: "1. Eigendom en beheerrechten van de Microsoft 365-tenant",
    detail:
      "Controleer of jouw bedrijf zelf Global Admin blijft en juridisch eigenaar is van het domein en de tenant, zodat je bij een eventuele overstap nooit vastzit.",
  },
  {
    title: "2. Licentietypes per medewerker (geen onnodige E3/Business Premium)",
    detail:
      "Niet elke medewerker heeft dezelfde rechten of desktop-apps nodig. Laat per functie vastleggen welke licentie nodig is en hoe snel je kunt op- of afschalen.",
  },
  {
    title: "3. Aparte back-up buiten Microsoft 365 om",
    detail:
      "Microsoft zorgt voor beschikbaarheid van het platform, maar niet voor langdurige herstelpunten bij verwijderde mappen of ransomware. Vraag hoe Exchange, Teams en SharePoint worden geback-upt.",
  },
  {
    title: "4. Duidelijke grens tussen standaard beheer en meerwerk",
    detail:
      "Vraag op papier wat in het vaste bedrag per werkplek zit (bijv. nieuwe gebruiker aanmaken, MFA instellen, wachtwoordreset) en wat apart op nacalculatie wordt gefactureerd.",
  },
  {
    title: "5. Beveiligingsbasis (MFA, Conditional Access & apparaatbeheer)",
    detail:
      "Laat vastleggen welke beveiligingsmaatregelen standaard worden ingericht op zakelijke én eventuele privé-telefoons of laptops.",
  },
  {
    title: "6. Contractduur, indexatie en exit-afspraken",
    detail:
      "Controleer de looptijd van zowel het beheercontract als jaarlijkse Microsoft-licentiecommitments (NCE) en tegen welk tarief de leverancier meewerkt bij overdracht.",
  },
];

export default function Microsoft365UitbestedenPost() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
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
          { name: "Blog", url: "https://jouwit.nl/blog" },
          {
            name: "Microsoft 365 werkplekken uitbesteden",
            url: "https://jouwit.nl/blog/microsoft-365-werkplekken-uitbesteden",
          },
        ]}
      />

      <Header />

      {/* ARTIKEL HEADER */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-blue-300">
            <a href="/blog" className="hover:underline">
              ← Terug naar blog
            </a>
            <span>•</span>
            <span>ZAKELIJK ADVIES • M365 &amp; AZURE</span>
            <span>•</span>
            <span>Bijgewerkt: 8 december 2026</span>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight md:text-5xl">
            Microsoft 365 werkplekken uitbesteden: zo bereid je het goed voor
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Het uitbesteden van Microsoft 365-werkplekken en cloudbeheer geeft
            rust, mits de afspraken vooraf kloppen. Met{" "}
            <a
              href="/diensten/zakelijk"
              className="font-semibold text-blue-300 underline hover:text-blue-200"
            >
              onafhankelijk Microsoft 365 &amp; Azure advies
            </a>{" "}
            voorkom je dat je betaalt voor te zware licenties of onduidelijke
            beheercontracten.
          </p>
        </div>
      </section>

      {/* ARTIKEL INHOUD */}
      <article className="py-20">
        <div className="mx-auto max-w-3xl space-y-12 px-6 leading-8 text-slate-700">
          {/* DIRECT ANTWOORD VOOR AEO */}
          <div className="rounded-3xl border border-blue-200 bg-blue-50/70 p-7 text-slate-800">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Kort samengevat
            </p>
            <p className="mt-2 text-base leading-7">
              <strong>
                Bereid het uitbesteden van Microsoft 365 altijd voor met een
                onafhankelijke inventarisatie
              </strong>{" "}
              van je huidige licenties, beheerrechten, back-up en gewenste
              ondersteuning. Omdat uitvoerende ICT-partijen vaak ook de
              licenties en uren verkopen, helpt een objectieve vragenlijst
              vooraf om offertes eerlijk te vergelijken en grip te houden op
              kosten en beveiliging.
            </p>
          </div>

          {/* SECTIE 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Waar gaat het in de praktijk vaak mis bij M365-beheer uitbesteden?
            </h2>
            <p>
              Veel mkb-bedrijven in Overijssel (o.a. Twente, Almelo en
              Enschede), Gelderland en Noord-Brabant stappen over op een vast
              bedrag per werkplek per maand. Zonder scherpe voorbereiding
              ontstaan daarna vaak drie knelpunten:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Te zware of dubbele licenties:</strong> Medewerkers
                hebben een uitgebreid pakket terwijl een lichtere licentie
                volstaat, of oude accounts van vertrokken collega&apos;s lopen
                maandenlang door.
              </li>
              <li>
                <strong>Onduidelijkheid over wat &ldquo;beheer&rdquo; inhoudt:</strong>{" "}
                Het aanpassen van een gedeelde mailbox, rechtenstructuur in
                SharePoint of nieuwe laptop inrichten blijkt achteraf toch
                meerwerk op nacalculatie.
              </li>
              <li>
                <strong>Geen onafhankelijk tegengeluid:</strong> Als dezelfde
                partij adviseert én uitvoert, is het voor een ondernemer lastig
                te beoordelen of voorgestelde migraties of extra modules echt
                nodig zijn.
              </li>
            </ul>
          </section>

          {/* PRAKTISCHE CHECKLIST */}
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Checklist: 6 punten om te controleren vóór je tekent
            </h2>
            <p>
              Gebruik onderstaande checklist bij het aanvragen of vergelijken
              van offertes voor Microsoft 365 werkplekbeheer:
            </p>

            <div className="space-y-4">
              {checklistItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTIE 3: ROL VAN JOUW IT */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Hoe onafhankelijk advies van Jouw IT je voorbereidt
            </h2>
            <p>
              Bij{" "}
              <a
                href="/diensten/zakelijk"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Jouw IT Zakelijk Advies
              </a>{" "}
              voeren wij zelf bewust geen Microsoft 365- of Azure-implementaties
              uit en verkopen wij geen licenties. Wij lichten jouw huidige
              omgeving en wensen door, stellen een gerichte vragenlijst op voor
              kandidaat-leveranciers en leveren een helder adviesrapport zonder
              vakjargon.
            </p>
            <p>
              Zo ga je goed voorbereid het gesprek aan met een uitvoerende
              ICT-partij naar keuze. Bekijk ook onze{" "}
              <a
                href="/tarieven"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                tarieven en werkwijze
              </a>{" "}
              of lees meer over onze{" "}
              <a
                href="/regio/overijssel"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                zakelijke ondersteuning in Twente en Overijssel
              </a>
              .
            </p>
          </section>

          {/* VEELGESTELDE VRAGEN */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Veelgestelde vragen over Microsoft 365 uitbesteden
            </h2>
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Waar moet je op letten bij het uitbesteden van Microsoft 365
                  werkplekken?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Let vooraf op de exacte verdeling van licentiekosten, eigendom
                  en beheerrechten van je Microsoft 365-tenant, back-up van
                  e-mail en SharePoint/OneDrive, opzegtermijnen en welke support
                  wel of niet binnen het vaste maandbedrag valt.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Waarom eerst onafhankelijk advies voordat ik Microsoft 365
                  beheer uitbesteed?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Een uitvoerende ICT-partij verkoopt vaak ook de licenties en
                  het beheercontract. Jouw IT voert zelf geen implementaties uit
                  en geeft een objectieve doorlichting en vragenlijst waarmee je
                  offertes eerlijk vergelijkt en onnodige kosten voorkomt.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Wat kost onafhankelijk Microsoft 365 advies bij Jouw IT?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Onafhankelijk zakelijk advies voor Microsoft 365 en Azure
                  wordt aangeboden op basis van een vrijblijvende offerte op
                  maat (prijs op aanvraag), afgestemd op het aantal gebruikers
                  en je concrete vraagstukken.
                </p>
              </div>
            </div>
          </section>

          {/* CTA BLOK */}
          <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">
              Ga goed voorbereid het gesprek aan met je ICT-leverancier
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              Wil je een onafhankelijke blik op je Microsoft 365- of
              Azure-omgeving in Overijssel, Gelderland, Noord-Brabant of op
              afstand? Vraag vrijblijvend een kennismaking of offerte aan.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Vrijblijvend adviesgesprek plannen →
              </a>
              <a
                href="/diensten/zakelijk"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Bekijk zakelijk advies
              </a>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}