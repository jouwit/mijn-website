import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Microsoft 365 & Azure Uitbesteden? Eerst Onafhankelijk Advies | Jouw IT",
  description:
    "Voorkom te hoge licentie- en beheerkosten bij het uitbesteden van Microsoft 365 werkplekken. Onafhankelijke analyse, vragenlijst en adviesrapport in Overijssel, Gelderland & Noord-Brabant.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Waarom eerst onafhankelijk advies voordat ik Microsoft 365 werkplekken uitbesteed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Veel bedrijven betalen ongemerkt voor overbodige licenties of onduidelijke beheerafspraken. Jouw IT voert zelf geen implementaties uit en geeft een objectieve analyse en vragenlijst waarmee je gericht een uitvoerende partij kiest of aanstuurt.",
      },
    },
    {
      "@type": "Question",
      name: "Voert Jouw IT zelf het Microsoft 365- of Azure-beheer uit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nee, Jouw IT richt zich puur op onafhankelijk advies, doorlichting en voorbereiding. Zo blijft ons advies objectief en zonder eigen verkoopbelang op licenties of migratietrajecten.",
      },
    },
    {
      "@type": "Question",
      name: "In welke regio's geeft Jouw IT zakelijk IT-advies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wij helpen ondernemers en organisaties in Overijssel, Gelderland en Noord-Brabant, zowel op locatie als op afstand.",
      },
    },
  ],
};

const whatWeInspect = [
  {
    title: "Huidige Microsoft 365- en Azure-inrichting",
    description:
      "We nemen de huidige situatie kritisch onder de loep: hoe zijn werkplekken, e-mail, toegang, rechten en cloudomgeving nu ingericht en waar wringt het in de praktijk?",
  },
  {
    title: "Licenties, kosten & overbodige complexiteit",
    description:
      "We brengen in kaart waar onnodig betaald wordt voor te zware licenties of dubbele oplossingen, en waar een eenvoudigere opzet juist meer rust en overzicht geeft.",
  },
  {
    title: "Beveiliging, continuïteit & risico's",
    description:
      "We signaleren kwetsbaarheden op hoofdlijnen — zoals toegangsbeveiliging, back-up, afhankelijkheden en blinde vlekken — zodat je weet welke risico's prioriteit hebben.",
  },
  {
    title: "Gerichte vragen & adviesrapport voor uitvoering",
    description:
      "Je krijgt een concreet adviesoverzicht en een scherpe vragenlijst waarmee je bij een uitvoerende ICT-partij gericht kunt doorvragen en offertes kunt vergelijken.",
  },
];

export default function ZakelijkAdviesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://jouwit.nl" },
          { name: "Diensten", url: "https://jouwit.nl/#diensten" },
          {
            name: "Zakelijk Advies (M365 & Azure)",
            url: "https://jouwit.nl/diensten/zakelijk",
          },
        ]}
      />

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            ZAKELIJK ADVIES • MICROSOFT 365 &amp; AZURE
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Onafhankelijk Microsoft 365 &amp; Azure advies — zonder eigen
            implementatie.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Wij nemen jouw bedrijf en huidige IT-omgeving onder de loep,
            stellen de juiste vragen en geven een eerlijk advies wat er moet
            gebeuren. Zelf voeren wij geen wijzigingen of implementaties uit:
            ons advies neem je mee naar de partij die het voor je gaat realiseren.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Adviesgesprek plannen →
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

      {/* KERNBOODSCHAP / ROLVERDELING */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Heldere rolverdeling
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 md:text-3xl">
              Eerst scherp analyseren en adviseren, daarna laten uitvoeren.
            </h2>
            <p className="mt-4 leading-7 text-slate-700">
              Bij Microsoft 365 en Azure draait het voor ondernemers in{" "}
              <a
                href="/regio/overijssel"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Overijssel
              </a>
              ,{" "}
              <a
                href="/regio/gelderland"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Gelderland
              </a>{" "}
              en{" "}
              <a
                href="/regio/noord-brabant"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Noord-Brabant
              </a>{" "}
              om overzicht, veiligheid en kostenbeheersing. Omdat wij zelf geen
              licenties verkopen en geen implementaties of beheer op M365/Azure
              uitvoeren, krijg je van ons een onafhankelijk verhaal: wat is nu
              logisch, wat kan wachten en waar moet een uitvoerende partij
              concreet op worden afgerekend? Lees ook meer over{" "}
              <a
                href="/blog/microsoft-365-werkplekken-uitbesteden"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Microsoft 365 werkplekken uitbesteden
              </a>
              .
            </p>
          </div>

          {/* WAT WE ONDER DE LOEP NEMEN */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Waar we tijdens een adviesronde op letten
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {whatWeInspect.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* WEL / NIET OVERZICHT */}
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-lg font-bold text-slate-900">
                Wat je van ons krijgt
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-blue-600">✓</span>
                  <span>
                    Een frisse, onafhankelijke blik op jouw huidige Microsoft
                    365- en Azure-situatie
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-blue-600">✓</span>
                  <span>
                    Gerichte vragen die de kern van jouw wensen en knelpunten
                    blootleggen
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-blue-600">✓</span>
                  <span>
                    Een concreet adviesoverzicht dat je direct kunt meenemen naar
                    een uitvoerende partij
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-lg font-bold text-slate-900">
                Wat wij bewust niet doen
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-400">—</span>
                  <span>
                    Wij passen zelf geen Microsoft 365- of Azure-omgevingen aan
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-400">—</span>
                  <span>
                    Wij verzorgen zelf geen migraties, configuraties of
                    werkplekimplementaties
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-slate-400">—</span>
                  <span>
                    Wij verkopen geen standaard licentiepakketten met verborgen
                    marges
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Veelgestelde vragen over onafhankelijk M365 &amp; Azure advies
            </h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Waarom eerst onafhankelijk advies voordat ik Microsoft 365
                  werkplekken uitbesteed?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Veel bedrijven betalen ongemerkt voor overbodige licenties of
                  onduidelijke beheerafspraken. Jouw IT voert zelf geen
                  implementaties uit en geeft een objectieve analyse en
                  vragenlijst waarmee je gericht een uitvoerende partij kiest of
                  aanstuurt.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  Voert Jouw IT zelf het Microsoft 365- of Azure-beheer uit?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Nee, Jouw IT richt zich puur op onafhankelijk advies,
                  doorlichting en voorbereiding. Zo blijft ons advies objectief
                  en zonder eigen verkoopbelang op licenties of
                  migratietrajecten.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-bold text-slate-900">
                  In welke regio&apos;s geeft Jouw IT zakelijk IT-advies?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Wij helpen ondernemers en organisaties in Overijssel,
                  Gelderland en Noord-Brabant, zowel op locatie als op afstand.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Sparren over Microsoft 365 of Azure?
            </p>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              Ga goed voorbereid het gesprek aan met een uitvoerende partij.
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Neem contact op voor een adviesgesprek in Overijssel, Gelderland
              en Noord-Brabant of op afstand, zodat je precies weet welke
              stappen en vragen nodig zijn.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Neem contact op →
              </a>
              <a
                href="/diensten/websites"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Beheer &amp; verbetering websites
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}