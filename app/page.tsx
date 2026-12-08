import type { Metadata } from "next";
import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title:
    "Jouw IT | Websitebeheer & Verbetering, M365/Azure Advies & Computerhulp",
  description:
    "Jouw IT in Overijssel (o.a. Twente, Almelo & Enschede), Gelderland en Noord-Brabant: websitebeheer & SEO vanaf € 399, onafhankelijk Microsoft 365 & Azure advies (offerte op maat) en computerhulp (€ 45/uur, min. 30 min, geen voorrijkosten in Almelo e.o.).",
};

const services = [
  {
    badge: "Bestaande Websites • Vanaf € 399",
    title: "Websitebeheer, Verbetering & Vindbaarheid",
    description:
      "Geen dure nieuwbouw, maar jouw huidige website veilig houden, versnellen en beter vindbaar maken in Google. Inclusief onderhoud, SEO/AEO en campagne-ondersteuning.",
    highlights: [
      "Updates, back-ups, SSL, DNS & hostingbeheer",
      "Snelheid, conversie & technische SEO verbeteren",
      "Koppeling & optimalisatie voor Google/Meta Ads & GA4",
    ],
    href: "/diensten/websites",
    cta: "Bekijk websitebeheer →",
  },
  {
    badge: "Zakelijk Advies • Offerte op maat",
    title: "Onafhankelijk Microsoft 365 & Azure Advies",
    description:
      "Objectieve doorlichting van jouw M365- of Azure-omgeving met een gerichte vragenlijst en concreet adviesrapport. Zelf implementeren wij niets — je neemt het advies mee naar jouw uitvoerende partij.",
    highlights: [
      "Onafhankelijke analyse & second opinion op licenties",
      "Gerichte vragenlijst voor jouw wensen en risico's",
      "Concreet adviesrapport zonder eigen verkoopbelang",
    ],
    href: "/diensten/zakelijk",
    cta: "Lees meer over M365/Azure advies →",
  },
  {
    badge: "Particulier • € 45/uur",
    title: "Computerhulp & Laptop Service",
    description:
      "Persoonlijke hulp aan huis of op afstand in Overijssel, Gelderland en Noord-Brabant. Van trage laptops opschonen tot wifi, e-mail en printers — ook 's avonds en in het weekend.",
    highlights: [
      "€ 45/uur incl. btw (minimale afname 30 minuten)",
      "Geen voorrijkosten in Almelo en omstreken",
      "No cure, no pay garantie op softwareproblemen",
    ],
    href: "/diensten/computerhulp",
    cta: "Bekijk computerhulp →",
  },
];

const pillars = [
  {
    title: "Geen onnodige nieuwbouw",
    text: "Een bestaande website hoeft zelden opnieuw gebouwd te worden. Met gericht onderhoud, snelheidsoptimalisatie en SEO haal je veel meer uit je huidige site.",
  },
  {
    title: "Onafhankelijk M365 & Azure advies",
    text: "Omdat wij zelf geen migraties uitvoeren en geen licenties verkopen, krijg je een objectieve analyse waarmee je sterk staat richting een uitvoerende ICT-partij.",
  },
  {
    title: "Flexibel & regionaal bereikbaar",
    text: "Actief in Twente (Almelo, Enschede, Hengelo), Overijssel, Gelderland en Noord-Brabant — ook 's avonds (18:00–00:00) en in het weekend.",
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
              OVERIJSSEL (TWENTE) • GELDERLAND • NOORD-BRABANT
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Bestaande websites verbeteren, scherp{" "}
              <span className="text-blue-400">M365 &amp; Azure advies</span> en
              betrouwbare computerhulp.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300 md:text-xl">
              Jouw IT houdt het helder: wij bouwen geen nieuwe websites en
              voeren geen M365-migraties uit, maar zorgen wél voor beheer en
              optimalisatie van jouw huidige website, onafhankelijk IT-advies
              en snelle computerhulp aan huis of op afstand.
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
              Actief in{" "}
              <a
                href="/regio/overijssel"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Overijssel (o.a. Twente, Almelo &amp; Enschede)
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
              </a>
              .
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
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-slate-200 bg-white p-8"
              >
                <h3 className="text-xl font-bold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {pillar.text}
                </p>
              </div>
            ))}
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
              Vanuit Almelo ondersteunt Jouw IT particulieren en ondernemers in
              Twente, Overijssel, Gelderland en Noord-Brabant (en op afstand).
              Door bewust te kiezen voor drie specialismen — bestaande websites
              beheren en verbeteren, onafhankelijke analyses voor Microsoft 365
              &amp; Azure en snelle computerhulp — weet je altijd precies waar
              je aan toe bent.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/blog"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
              >
                Lees onze IT-tips &amp; blog →
              </a>
              <a
                href="/regio/overijssel"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
              >
                Werkgebied Twente &amp; Overijssel →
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
            Stuur je vraag door via het formulier. Wij denken vrijblijvend met
            je mee — ook &apos;s avonds en in het weekend.
          </p>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <ContactForm />

            <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 text-left sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Werkgebied
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Overijssel (Twente, Almelo &amp; Enschede), Gelderland &amp;
                  Noord-Brabant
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

      <Footer />
    </main>
  );
}