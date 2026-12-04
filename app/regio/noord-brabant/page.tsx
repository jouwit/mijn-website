import type { Metadata } from "next";
import Header from "@/components/Header";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title:
    "Websitebeheer, M365/Azure Advies & Computerhulp in Noord-Brabant | Jouw IT",
  description:
    "Jouw IT in Noord-Brabant (o.a. Eindhoven, Tilburg, Breda, 's-Hertogenbosch en Helmond): beheer en verbetering van bestaande websites, onafhankelijk Microsoft 365 & Azure advies en computerhulp (€ 45/uur).",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Websitebeheer, Onafhankelijk M365/Azure Advies & Computerhulp in Noord-Brabant",
  provider: {
    "@type": "ProfessionalService",
    name: "Jouw IT",
    url: "https://jouwit.nl",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Noord-Brabant",
  },
  description:
    "Beheer en optimalisatie van bestaande websites, onafhankelijk Microsoft 365 & Azure advies en computerhulp in Noord-Brabant.",
};

export default function NoordBrabantPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://jouwit.nl" },
          {
            name: "Noord-Brabant",
            url: "https://jouwit.nl/regio/noord-brabant",
          },
        ]}
      />

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            REGIO NOORD-BRABANT • EINDHOVEN, TILBURG, BREDA &amp; DEN BOSCH
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Bestaande websites verbeteren en scherp M365/Azure advies in
            Noord-Brabant.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            In Noord-Brabant ondersteunt Jouw IT ambitieuze ondernemers,
            zelfstandigen en particulieren in onder meer Eindhoven, Tilburg,
            Breda, &apos;s-Hertogenbosch en Helmond. Wij halen meer rendement uit
            je huidige website en geven onafhankelijk IT-advies zonder eigen
            implementatietrajecten.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Plan een vrijblijvend gesprek →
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

      {/* INHOUD */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl space-y-14 px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Direct schakelen in Noord-Brabant
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Waarom Brabantse ondernemers kiezen voor één onafhankelijke sparringpartner
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Veel bedrijven in Noord-Brabant hebben al een website en een
              Microsoft 365- of Azure-omgeving, maar merken dat techniek,
              vindbaarheid en kosten langzaam uit de pas lopen. Wij bieden een
              heldere, nuchtere blik van buitenaf: doorlopend websitebeheer en
              SEO op afstand of op afspraak, en onafhankelijk advies voordat je
              grote IT-beslissingen neemt.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Website-optimalisatie &amp; vindbaarheid
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Geen kostbare herbouw, maar gerichte verbetering van snelheid,
                conversie, technische SEO/AEO en online campagnes voor jouw
                bestaande website in Noord-Brabant.
              </p>
              <a
                href="/diensten/websites"
                className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Meer over websitebeheer →
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Onafhankelijke M365 &amp; Azure doorlichting
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Wij brengen knelpunten, overbodige licenties en
                beveiligingsvragen helder in kaart. Ons adviesrapport neem je
                mee naar de partij die de uitvoering voor je verzorgt.
              </p>
              <a
                href="/diensten/zakelijk"
                className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Meer over M365/Azure advies →
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Snelle computerhulp (€ 45/uur)
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Hulp bij trage laptops, Windows-problemen, e-mail en
                beveiliging — direct op afstand of op afspraak in Noord-Brabant,
                inclusief no cure, no pay op softwareproblemen.
              </p>
              <a
                href="/diensten/computerhulp"
                className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Meer over computerhulp →
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">
              Samen kijken naar jouw website of IT-omgeving in Noord-Brabant?
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              Ook buiten standaard kantoortijden bereikbaar: ma–vr
              18:00–00:00 uur en za–zo 08:00–18:00 uur.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Vrijblijvend contact opnemen →
              </a>
              <a
                href="/regio/overijssel"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Bekijk ook regio Overijssel →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}