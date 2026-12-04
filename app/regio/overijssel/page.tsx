import type { Metadata } from "next";
import Header from "@/components/Header";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title:
    "Websitebeheer, M365/Azure Advies & Computerhulp in Overijssel | Jouw IT",
  description:
    "Jouw IT in Overijssel (o.a. Almelo, Enschede, Hengelo, Zwolle en Deventer): beheer en verbetering van bestaande websites, onafhankelijk Microsoft 365 & Azure advies en computerhulp (€ 45/uur, no cure no pay).",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "IT-ondersteuning, Websitebeheer & M365/Azure Advies in Overijssel",
  provider: {
    "@type": "ProfessionalService",
    name: "Jouw IT",
    url: "https://jouwit.nl",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Overijssel",
  },
  description:
    "Beheer en verbetering van bestaande websites (geen nieuwbouw), onafhankelijk Microsoft 365 & Azure advies en computerhulp in Overijssel.",
};

export default function OverijsselPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://jouwit.nl" },
          { name: "Overijssel", url: "https://jouwit.nl/regio/overijssel" },
        ]}
      />

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            REGIO OVERIJSSEL • TWENTE, SALLAND &amp; REGIO ZWOLLE
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Nuchtere IT-ondersteuning en websiteverbetering in Overijssel.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Vanuit onze thuisbasis in Overijssel ondersteunen wij zzp&apos;ers,
            mkb-bedrijven en particulieren in onder meer Almelo, Enschede,
            Hengelo, Rijssen, Deventer en Zwolle. Korte lijnen, heldere
            afspraken en direct resultaat op wat je al hebt staan.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Afspraak of advies in Overijssel →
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
              Dichtbij &amp; flexibel in Overijssel
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Waar ondernemers en particulieren in Overijssel ons voor inschakelen
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Veel maakbedrijven, dienstverleners en lokale ondernemers in
              Overijssel hebben al jaren een prima website of Microsoft
              365-omgeving draaien, maar missen één betrokken aanspreekpunt om
              die scherp, snel en veilig te houden. Omdat wij in de regio
              gevestigd zijn, schakelen we snel — zowel op locatie als op
              afstand, ook in de avonduren en in het weekend.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Bestaande websites sneller &amp; beter vindbaar
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Wij bouwen geen nieuwe websites vanaf nul, maar nemen het
                technisch beheer, updates, laadsnelheid en regionale SEO van
                jouw bestaande website in Overijssel uit handen.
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
                Onafhankelijk M365 &amp; Azure advies
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Twijfel je over je huidige ICT-contract, licentiekosten of
                cloudveiligheid? Wij lichten je omgeving onafhankelijk door en
                leveren een concreet adviesrapport voor jouw uitvoerende
                partij.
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
                Computerhulp &amp; laptop APK aan huis
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Snelle hulp bij trage laptops, Windows-storingen, wifi en
                printers voor € 45/uur (incl. btw, no cure no pay). In
                Overijssel komen we graag bij je langs of helpen we direct op
                afstand.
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
              Direct sparren in Overijssel?
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              Bereikbaar op maandag t/m vrijdag van 18:00 tot 00:00 uur en in
              het weekend van 08:00 tot 18:00 uur.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Neem contact op →
              </a>
              <a
                href="/regio/gelderland"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Ook actief in Gelderland →
              </a>
            </div>
          </div>
        </div>

        <Footer />
      </section>
    </main>
  );
}