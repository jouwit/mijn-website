import type { Metadata } from "next";
import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title:
    "Jouw IT | Websitebeheer & Verbetering, M365/Azure Advies & Computerhulp | Overijssel, Gelderland & Noord-Brabant",
  description:
    "Jouw IT in Overijssel, Gelderland en Noord-Brabant: wij beheren en verbeteren bestaande websites (onderhoud, snelheid, SEO & campagnes), geven onafhankelijk Microsoft 365 & Azure advies en bieden computerhulp (€ 45/uur).",
};

const services = [
  {
    badge: "Bestaande Websites",
    title: "Websitebeheer, Verbetering & Vindbaarheid",
    description:
      "Geen dure nieuwbouw, maar het veilig houden, versnellen en doorontwikkelen van jouw bestaande website. Inclusief hosting, onderhoud, SEO/AEO en ondersteuning rond online campagnes.",
    highlights: [
      "Updates, back-ups, SSL, DNS & hostingbeheer",
      "Snelheid, conversie & technische SEO verbeteren",
      "Koppeling & optimalisatie voor Google/Meta Ads & analytics",
    ],
    href: "/diensten/websites",
    cta: "Bekijk websitebeheer →",
  },
  {
    badge: "Zakelijk Advies",
    title: "Onafhankelijk Microsoft 365 & Azure Advies",
    description:
      "Wij nemen jouw bedrijf en huidige M365- of Azure-omgeving onder de loep, stellen gerichte vragen en leveren een helder adviesrapport. Zelf implementeren wij niets — je neemt ons advies mee naar jouw uitvoerende partij.",
    highlights: [
      "Onafhankelijke analyse & second opinion",
      "Gerichte vragenlijst voor jouw wensen en risico's",
      "Concreet adviesrapport voor een uitvoerende ICT-partij",
    ],
    href: "/diensten/zakelijk",
    cta: "Lees meer over M365/Azure advies →",
  },
  {
    badge: "Particulier & Hulp",
    title: "Computerhulp & Laptop Service",
    description:
      "Persoonlijke hulp in Overijssel, Gelderland en Noord-Brabant of op afstand. Van trage laptops opschonen tot wifi, printers en back-ups — ook 's avonds en in het weekend.",
    highlights: [
      "Laptop & PC grondig opschonen en versnellen",
      "Helder uurtarief van € 45/uur (incl. btw)",
      "No cure, no pay garantie op softwareproblemen",
    ],
    href: "/diensten/computerhulp",
    cta: "Bekijk computerhulp →",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white md:py-32">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
              OVERIJSSEL • GELDERLAND • NOORD-BRABANT
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Bestaande websites verbeteren, scherp{" "}
              <span className="text-blue-400">M365 &amp; Azure advies</span> en
              betrouwbare computerhulp.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300 md:text-xl">
              Jouw IT houdt het helder en eerlijk: wij bouwen geen nieuwe
              websites en voeren geen M365-migraties uit, maar zorgen wél voor
              het beheer en de verbetering van jouw huidige website, geven
              onafhankelijk advies voor jouw IT-omgeving en helpen je snel bij
              laptop- en computerproblemen.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-500"
              >
                Vrijblijvend contact opnemen →
              </a>
              <a
                href="/tarieven"
                className="rounded-xl border border-white/25 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Bekijk tarieven
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DIENSTEN */}
      <section id="diensten" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Onze diensten
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Drie duidelijke pijlers, zonder onnodige omwegen.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Of je nu jouw bestaande website beter wilt laten presteren, een
              onafhankelijke blik zoekt op Microsoft 365 &amp; Azure, of directe
              computerhulp zoekt in Overijssel, Gelderland en Noord-Brabant.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div>
                  <span className="inline-block rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {service.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-6 text-sm text-slate-700">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="font-bold text-blue-600">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href={service.href}
                    className="inline-flex items-center font-semibold text-blue-700 hover:text-blue-800"
                  >
                    {service.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISE / WERKWIJZE */}
      <section
        id="expertise"
        className="border-y border-slate-200 bg-slate-50 py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Waarom Jouw IT
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Eerlijk advies en zichtbare verbetering op wat je al hebt.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-bold text-slate-900">
                Geen onnodige nieuwbouw
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Een bestaande website hoeft zelden volledig opnieuw gebouwd te
                worden. Met gericht technisch onderhoud, snelheidsoptimalisatie,
                SEO en slimme aanpassingen haal je veel meer uit je huidige
                site.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-bold text-slate-900">
                100% onafhankelijk M365 &amp; Azure advies
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Omdat wij zelf geen M365- of Azure-implementaties uitvoeren en
                geen licenties verkopen, krijg je een objectieve analyse en
                vragenlijst waarmee je sterk staat richting een uitvoerende
                partij.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-bold text-slate-900">
                Flexibel &amp; regionaal bereikbaar
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Actief in Overijssel, Gelderland en Noord-Brabant — ook in de
                avonduren (18:00–00:00) en in het weekend. Korte lijnen, heldere
                afspraken en geen vakjargon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OVER ONS */}
      <section id="over" className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Over Jouw IT
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Praktische IT-ondersteuning met nuchtere, no-nonsense aanpak.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Jouw IT ondersteunt zowel particulieren als ondernemers in
              Overijssel, Gelderland en Noord-Brabant (en op afstand). Door
              bewust te kiezen voor wat wij het beste doen — bestaande
              websites beheren en laten groeien, scherpe onafhankelijke
              analyses maken voor Microsoft 365 &amp; Azure, en snelle
              computerhulp bieden — weet je altijd precies waar je aan toe bent.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/blog"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
              >
                Lees onze IT-tips &amp; blog →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            Contact opnemen
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Sparren over jouw website, M365/Azure of computerhulp?
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Vul het formulier in met jouw vraag. Wij denken vrijblijvend met je
            mee in Overijssel, Gelderland en Noord-Brabant — ook in de
            avonduren en in het weekend.
          </p>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <ContactForm />

            <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 text-left sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Werkgebied
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Overijssel, Gelderland &amp; Noord-Brabant (en op afstand)
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Bereikbaarheid
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Ma–vr 18:00–00:00 &amp; za–zo 08:00–18:00
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

     {/* FOOTER */}
      <footer className="border-t border-white/10 bg-slate-950 py-12 text-white">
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
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span>Werkgebied:</span>
                <a href="/regio/overijssel" className="transition hover:text-white">
                  Overijssel
                </a>
                <span>•</span>
                <a href="/regio/gelderland" className="transition hover:text-white">
                  Gelderland
                </a>
                <span>•</span>
                <a href="/regio/noord-brabant" className="transition hover:text-white">
                  Noord-Brabant
                </a>
              </div>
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
              <a href="/#expertise" className="hover:text-white">
                Expertise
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