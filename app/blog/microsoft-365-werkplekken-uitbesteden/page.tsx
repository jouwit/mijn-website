import type { Metadata } from "next";
import Header from "@/components/Header";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Microsoft 365 werkplekken uitbesteden: zo bereid je het goed voor | Jouw IT",
  description:
    "Wil je Microsoft 365 of Azure werkplekken uitbesteden in Overijssel, Gelderland of Noord-Brabant? Lees welke vragen je vooraf moet stellen en hoe onafhankelijk IT-advies dure miskopen en datalekken voorkomt.",
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Microsoft 365 werkplekken uitbesteden: zo bereid je het goed voor",
  description:
    "Onafhankelijk advies voor ondernemers in Overijssel, Gelderland en Noord-Brabant die Microsoft 365 of Azure willen uitbesteden: waar let je op bij licenties, security en offertes van uitvoerende partijen?",
  datePublished: "2026-12-04",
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

export default function Microsoft365WerkplekkenPost() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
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
      <section className="bg-slate-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <a href="/" className="transition hover:text-white">
              Home
            </a>
            <span>/</span>
            <a href="/blog" className="transition hover:text-white">
              Blog
            </a>
            <span>/</span>
            <span className="text-blue-400">
              Microsoft 365 werkplekken uitbesteden
            </span>
          </div>

          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-200">
            <span>Zakelijk Advies • M365 &amp; Azure</span>
            <span>•</span>
            <span>4 december 2026</span>
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Microsoft 365 werkplekken uitbesteden: zo bereid je het goed voor
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Overweeg je om het beheer of de inrichting van Microsoft 365 en
            Azure uit te besteden aan een ICT-partij? Zonder goede
            voorbereiding betaal je al snel voor overbodige licenties of mis je
            cruciale beveiligingsafspraken. Dit moet je vooraf helder hebben.
          </p>
        </div>
      </section>

      {/* ARTIKEL INHOUD */}
      <article className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-6 leading-8 text-slate-700">
          {/* SAMENVATTINGSBLOK */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Kort samengevat
            </p>
            <p className="mt-2 text-base font-semibold text-slate-900">
              Voordat je een uitvoerende ICT-partij inschakelt voor Microsoft
              365 of Azure, loont het om jouw huidige omgeving onafhankelijk
              door te lichten. Bij Jouw IT voeren wij zelf geen wijzigingen of
              implementaties uit, maar leveren we een concreet adviesrapport en
              vragenlijst (€ 45/uur excl. btw) waarmee je scherp offertes
              vergelijkt.
            </p>
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Waarom ondernemers vaak te veel betalen bij uitbesteding
            </h2>
            <p>
              Wanneer je direct bij een ICT-leverancier aanklopt voor
              werkplekbeheer, krijg je vaak een standaard totaalpakket
              aangeboden. In de praktijk zien we bij mkb-bedrijven en zzp&apos;ers
              in Overijssel, Gelderland en Noord-Brabant vier terugkerende
              valkuilen:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-700">
              <li>
                <strong>Te zware Microsoft 365-licenties:</strong> Medewerkers
                hebben Business Premium terwijl Business Basic of Standard voor
                hun functie ruim voldoende is — of andersom, waardoor
                belangrijke security-functies juist ontbreken.
              </li>
              <li>
                <strong>Onduidelijke afspraken over beveiliging:</strong>{" "}
                Zaken als meervoudige verificatie (MFA), Conditional Access,
                e-mailauthenticatie (SPF, DKIM, DMARC) en back-up van SharePoint
                worden niet altijd standaard meegenomen.
              </li>
              <li>
                <strong>Onnodige Azure-complexiteit:</strong> Oude servers of
                koppelingen worden één-op-één naar Azure verplaatst zonder eerst
                te kijken of het eenvoudiger en goedkoper kan.
              </li>
              <li>
                <strong>Geen inzicht bij offertes:</strong> Zonder technische
                vragenlijst is het lastig om twee offertes eerlijk naast elkaar
                te leggen.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Wat Jouw IT vooraf voor jouw bedrijf in kaart brengt
            </h2>
            <p>
              Omdat wij zelf geen licenties verkopen en geen M365- of
              Azure-omgevingen beheren of aanpassen, heb je met Jouw IT een
              100% onafhankelijke sparringpartner aan jouw kant van de tafel:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-700">
              <li>
                <strong>Doorlichting van de huidige situatie:</strong> We
                kijken mee hoe e-mail, bestanden, rechten en apparaten nu zijn
                georganiseerd en waar knelpunten zitten.
              </li>
              <li>
                <strong>Inventarisatie van wensen &amp; risico&apos;s:</strong>{" "}
                We stellen gerichte vragen over groei, thuiswerken,
                informatiebeveiliging en continuïteit.
              </li>
              <li>
                <strong>Adviesrapport &amp; vragenlijst op maat:</strong> Je
                ontvangt een helder overzicht van wat er wél en niet nodig is,
                inclusief concrete vragen voor je huidige of nieuwe
                ICT-leverancier.
              </li>
              <li>
                <strong>Controle achteraf (optioneel):</strong> Heeft de
                uitvoerende partij het werk opgeleverd? Dan kunnen we
                desgewenst meekijken of de gemaakte afspraken netjes zijn
                doorgevoerd.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Wat kost een onafhankelijke M365 &amp; Azure doorlichting?
            </h2>
            <p>
              Je zit bij <strong className="text-slate-900">Jouw IT</strong>{" "}
              nergens aan vast. Je betaalt alleen voor het adviesgesprek en de
              uitwerking van het rapport:
            </p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <span>Onafhankelijk M365 &amp; Azure advies</span>
                  <strong className="text-slate-900">
                    € 45 per uur (excl. btw)
                  </strong>
                </li>
                <li className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <span>Eigen uitvoering of licentieverkoop</span>
                  <strong className="text-slate-900">
                    Geen — 100% onafhankelijk
                  </strong>
                </li>
                <li className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <span>Beschikbaarheid</span>
                  <strong className="text-slate-900">
                    Ma–vr 18:00–00:00 &amp; za–zo 08:00–18:00
                  </strong>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Werkgebied</span>
                  <strong className="text-slate-900">
                    Overijssel, Gelderland &amp; Noord-Brabant
                  </strong>
                </li>
              </ul>
            </div>
            <p>
              Lees meer over onze aanpak op de pagina{" "}
              <a
                href="/diensten/zakelijk"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Onafhankelijk Microsoft 365 &amp; Azure Advies
              </a>{" "}
              of bekijk het overzicht op onze{" "}
              <a
                href="/tarieven"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                tarievenpagina
              </a>
              .
            </p>
          </section>

          {/* CTA BLOK */}
          <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Eerst scherp advies, daarna laten uitvoeren
            </p>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              Laat jouw Microsoft 365 &amp; Azure plannen eerst onafhankelijk
              toetsen.
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Plan een vrijblijvend kennismakingsgesprek in Overijssel,
              Gelderland en Noord-Brabant of op afstand, zodat je met een
              helder verhaal naar een uitvoerende partij stapt.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Adviesgesprek plannen →
              </a>
              <a
                href="/diensten/zakelijk"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Meer over M365/Azure advies
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-12 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row">
            <div>
              <p className="text-xl font-bold">
                Jouw <span className="text-blue-400">IT</span>
              </p>
              <p className="mt-3 text-sm text-slate-400">
                Websitebeheer &amp; Verbetering • M365 &amp; Azure Advies •
                Computerhulp
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-slate-400">
              <a href="/#diensten" className="hover:text-white">
                Diensten
              </a>
              <a href="/tarieven" className="hover:text-white">
                Tarieven
              </a>
              <a href="/blog" className="hover:text-white">
                Blog
              </a>
              <a href="/#over" className="hover:text-white">
                Over ons
              </a>
              <a href="/#contact" className="hover:text-white">
                Contact
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-slate-500 md:flex-row">
            <p>© 2026 Jouw IT. Alle rechten voorbehouden.</p>
            <p>
              Websitebeheer &amp; Verbetering • M365 &amp; Azure Advies •
              Computerhulp
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}