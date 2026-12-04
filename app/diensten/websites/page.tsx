import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title:
    "Websitebeheer, Verbetering, SEO & Online Groei | Overijssel, Gelderland & Noord-Brabant",
  description:
    "Geen nieuwe website vanaf nul, maar het beheren, versnellen, beveiligen en verbeteren van jouw bestaande website. Inclusief hosting, onderhoud, SEO/AEO en online zichtbaarheid in Overijssel, Gelderland en Noord-Brabant.",
};

const websitePillars = [
  {
    title: "Technisch Beheer, Hosting & Onderhoud",
    description:
      "We houden jouw bestaande website veilig, actueel en bereikbaar: updates, back-ups, SSL, DNS, hosting en snelle opvolging bij storingen of foutmeldingen.",
  },
  {
    title: "Verbetering, Snelheid & Conversie",
    description:
      "We maken bestaande pagina's sneller, duidelijker en prettiger te gebruiken op mobiel en desktop, voeren gerichte verbeteringen door en zorgen dat bezoekers makkelijker contact opnemen.",
  },
  {
    title: "SEO, Regionale Vindbaarheid & AEO",
    description:
      "We verbeteren de vindbaarheid van je bestaande site in Google — in Overijssel, Gelderland en Noord-Brabant — én in AI-antwoorden met sterke structuur, metadata en inhoud.",
  },
  {
    title: "Online Campagnes & Meetbaarheid (Ads / Analytics)",
    description:
      "We koppelen en optimaliseren meetpunten en landingspagina's rondom Google Ads, Meta Ads en analytics, zodat je ziet wat werkt en advertenties en website op elkaar aansluiten.",
  },
];

export default function WebsitesBeheerPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            BESTAANDE WEBSITES • BEHEER, VERBETERING &amp; VIND BAARHEID
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Jouw bestaande website beheren en verbeteren — zonder dure
            nieuwbouw.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Wij bouwen geen nieuwe websites vanaf nul, maar nemen het beheer,
            onderhoud en de doorontwikkeling van jouw huidige website uit
            handen. Sneller, veiliger, beter vindbaar en afgestemd op jouw
            online doelen in Overijssel, Gelderland en Noord-Brabant.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Bespreek jouw website →
            </a>
            <a
              href="/tarieven"
              className="rounded-xl border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Bekijk maandpakket &amp; uurtarief
            </a>
          </div>
        </div>
      </section>

      {/* PIJLERS */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Wat we voor bestaande websites doen
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Alles gericht op stabiel beheer en meetbare verbetering.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Of je nu een vast maandpakket wilt voor doorlopend beheer en
              optimalisatie of losse verbeteringen wilt laten oppakken: je hebt
              één vast aanspreekpunt dat zowel de techniek als de vindbaarheid
              en online zichtbaarheid overziet.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {websitePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <h3 className="text-xl font-bold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Geen nieuwbouw, wél vooruitgang
            </p>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              Haal meer uit de website die je al hebt staan.
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Laat ons meekijken naar onderhoud, snelheid, SEO of online
              campagnes rondom je huidige website in Overijssel, Gelderland en
              Noord-Brabant.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Direct contact opnemen →
              </a>
              <a
                href="/diensten/zakelijk"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Microsoft 365 &amp; Azure advies
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-12 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row">
            <div>
              <p className="text-xl font-bold">
                Jouw <span className="text-blue-400">IT</span>
              </p>
              <p className="mt-3 text-sm text-slate-400">
                Websitebeheer • Verbetering &amp; SEO • M365/Azure Advies •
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