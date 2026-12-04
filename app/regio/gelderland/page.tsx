import type { Metadata } from "next";
import Header from "@/components/Header";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title:
    "Websitebeheer, M365/Azure Advies & Computerhulp in Gelderland | Jouw IT",
  description:
    "Jouw IT in Gelderland (o.a. Apeldoorn, Arnhem, Nijmegen, Ede, Doetinchem en Zutphen): bestaande websites beheren en optimaliseren, onafhankelijk Microsoft 365 & Azure advies en computerhulp (€ 45/uur).",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "IT-advies, Websitebeheer & Computerhulp in Gelderland",
  provider: {
    "@type": "ProfessionalService",
    name: "Jouw IT",
    url: "https://jouwit.nl",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Gelderland",
  },
  description:
    "Onafhankelijk Microsoft 365 & Azure advies, websitebeheer en optimalisatie van bestaande websites en computerhulp in Gelderland.",
};

export default function GelderlandPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://jouwit.nl" },
          { name: "Gelderland", url: "https://jouwit.nl/regio/gelderland" },
        ]}
      />

      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            REGIO GELDERLAND • ACHTERHOEK, VELUWE &amp; ARNHEM–NIJMEGEN
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Onafhankelijk IT-advies en website-optimalisatie in Gelderland.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Voor ondernemers en particulieren in Gelderland — van de
            Achterhoek en Zutphen tot Apeldoorn, Arnhem, Ede en Nijmegen —
            zorgt Jouw IT voor het doorontwikkelen van bestaande websites,
            objectieve Microsoft 365 &amp; Azure second opinions en directe
            computerhulp.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Vraag vrijblijvend advies aan →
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
              Grip op techniek en kosten in Gelderland
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Geen onnodige vernieuwing, wél meetbare verbetering
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Groeiende mkb-bedrijven en zelfstandigen in Gelderland krijgen bij
              ICT-vragen vaak meteen een duur nieuw traject voorgesteld. Wij
              draaien het om: eerst kijken wat er al staat en hoe dat beter,
              sneller en veiliger kan. Vanuit Overijssel zijn we snel ter
              plaatse in de Achterhoek, Stedendriehoek en Veluwe, en werken we
              efficiënt op afstand door heel Gelderland.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Second opinion op Microsoft 365 &amp; Azure
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Wij beoordelen je licenties, rechten en cloudopzet zonder eigen
                commercieel belang. Je ontvangt een helder adviesrapport en
                vragenlijst waarmee je jouw uitvoerende ICT-partij gericht
                aanstuurt.
              </p>
              <a
                href="/diensten/zakelijk"
                className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Bekijk onze werkwijze →
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Doorlopend websitebeheer &amp; SEO
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Houd je huidige website technisch gezond en beter vindbaar in
                Gelderland. Van updates en back-ups tot snelheidsoptimalisatie,
                SEO/AEO en ondersteuning bij online campagnes.
              </p>
              <a
                href="/diensten/websites"
                className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Bekijk websitebeheer →
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">
                Computerhulp op afstand &amp; op afspraak
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Traag systeem, vastlopende updates of hulp nodig bij back-ups en
                e-mail? Voor € 45/uur (incl. btw, no cure no pay) helpen we je
                snel verder — ook buiten kantoortijden.
              </p>
              <a
                href="/diensten/computerhulp"
                className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Bekijk computerhulp →
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">
              Kennismaken voor jouw bedrijf of computerhulp in Gelderland?
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              Stuur een bericht met je vraag; we denken vrijblijvend mee en
              reageren doorgaans dezelfde avond nog.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Contact opnemen →
              </a>
              <a
                href="/regio/noord-brabant"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Ook actief in Noord-Brabant →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}