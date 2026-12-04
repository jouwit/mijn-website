import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title:
    "Tarieven Websitebeheer, M365/Azure Advies & Computerhulp | Overijssel, Gelderland & Noord-Brabant",
  description:
    "Transparante tarieven van Jouw IT in Overijssel, Gelderland en Noord-Brabant: websitebeheer & verbetering (€ 400/maand of € 45/uur), onafhankelijk Microsoft 365 & Azure advies (€ 45/uur) en computerhulp (€ 45/uur, no cure no pay).",
};

const pricingPlans = [
  {
    badge: "Particulier & Hulp",
    title: "Computerhulp & Laptop Service",
    description:
      "Snelle hulp in Overijssel, Gelderland en Noord-Brabant of op afstand voor trage laptops, virussen, wifi en installaties.",
    price: "€ 45",
    unit: "/ uur",
    subtext: "Inclusief btw • Reiskosten in overleg",
    featured: false,
    features: [
      "Laptop of PC opschonen & APK (gem. 1 – 1,5 uur)",
      "Windows 11, wifi, printers & back-ups instellen",
      "Ook 's avonds (18:00–00:00) en in het weekend",
      "No cure, no pay garantie op softwareproblemen",
    ],
    cta: "Direct hulp aanvragen →",
  },
  {
    badge: "Zakelijk Advies (M365 & Azure)",
    title: "Onafhankelijke IT-Analyse & Advies",
    description:
      "Wij nemen jouw Microsoft 365- en Azure-omgeving onder de loep en leveren een concreet adviesrapport + vragenlijst voor jouw uitvoerende partij.",
    price: "€ 45",
    unit: "/ uur",
    subtext: "Exclusief btw • Of vaste adviessessie vooraf",
    featured: false,
    features: [
      "Doorlichting van huidige M365- & Azure-inrichting",
      "Gerichte vragen & second opinion op licenties en security",
      "Helder adviesrapport voor een uitvoerende ICT-partij",
      "100% onafhankelijk: wij voeren zelf geen wijzigingen uit",
    ],
    cta: "Adviesgesprek plannen →",
  },
  {
    badge: "Bestaande Websites • Ontzorgd",
    title: "Websitebeheer & Verbetering",
    description:
      "Doorlopend technisch onderhoud, beveiliging, SEO-optimalisatie en ondersteuning voor jouw bestaande website — zonder dure nieuwbouw.",
    price: "€ 400",
    unit: "/ maand",
    subtext: "Exclusief btw • Maandelijks opzegbaar",
    featured: true,
    features: [
      "Wekelijkse updates, beveiliging & dagelijkse back-ups",
      "Hosting-, DNS- en SSL-beheer + prioriteit bij storingen",
      "Doorlopende verbetering van snelheid, SEO & vindbaarheid",
      "Tot 4 uur/maand aan inhoudelijke wijzigingen & optimalisatie",
    ],
    cta: "Websitebeheer aanvragen →",
  },
];

export default function TarievenPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Header />

      {/* HERO */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            TRANSPARANTE PRIJZEN • OVERIJSSEL, GELDERLAND &amp; NOORD-BRABANT
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Heldere tarieven, geen verrassingen.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Eerlijke prijzen van Jouw IT voor het beheren en verbeteren van
            bestaande websites, onafhankelijk Microsoft 365 &amp; Azure advies
            en computerhulp in Overijssel, Gelderland en Noord-Brabant.
          </p>
        </div>
      </section>

      {/* TARIEVEN KAARTEN */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.title}
                className={`relative flex flex-col justify-between rounded-3xl p-8 ${
                  plan.featured
                    ? "border-2 border-blue-600 bg-blue-50/50 shadow-lg"
                    : "border border-slate-200 bg-white shadow-sm"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold text-white">
                    Meest gekozen voor websites
                  </div>
                )}

                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                    {plan.badge}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {plan.title}
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    {plan.description}
                  </p>

                  <div
                    className={`mt-6 border-t pt-6 ${
                      plan.featured ? "border-blue-100" : "border-slate-100"
                    }`}
                  >
                    <p className="text-3xl font-extrabold text-slate-900">
                      {plan.price}
                      <span className="text-sm font-normal text-slate-500">
                        {" "}
                        {plan.unit}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{plan.subtext}</p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-slate-700">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="font-bold text-blue-600">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href="/#contact"
                    className={`block w-full rounded-xl px-6 py-3.5 text-center font-semibold text-white transition ${
                      plan.featured
                        ? "bg-blue-600 hover:bg-blue-700"
                        : "bg-slate-900 hover:bg-blue-600"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            Particuliere computerhulp is inclusief 21% btw; zakelijke tarieven
            zijn exclusief 21% btw. Eventuele reiskosten in Overijssel,
            Gelderland of Noord-Brabant stemmen we altijd vooraf helder met je
            af.
          </p>

          {/* EXTRA TOELICHTING / FAQ */}
          <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-10">
            <h2 className="text-xl font-bold text-slate-900">
              Veelgestelde vragen over onze werkwijze &amp; tarieven
            </h2>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              <div>
                <h3 className="font-semibold text-slate-900">
                  Bouwen jullie ook nieuwe websites?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Nee, wij bouwen geen nieuwe websites vanaf nul. Wij richten ons
                  volledig op het{" "}
                  <strong className="text-slate-900">
                    beheren, beveiligen en verbeteren
                  </strong>{" "}
                  van jouw bestaande website (los voor € 45/uur of via ons
                  maandpakket).
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Voeren jullie Microsoft 365 &amp; Azure ook zelf uit?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Nee. Wij nemen je bedrijf en huidige omgeving onder de loep,
                  stellen de juiste vragen en geven een onafhankelijk advies
                  dat je direct kunt meenemen naar een uitvoerende partij.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Wat kost het opschonen van een laptop?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Een grondige opschoonbeurt valt onder ons uurtarief van{" "}
                  <strong className="text-slate-900">€ 45 per uur</strong>{" "}
                  (gemiddeld 1 tot 1,5 uur, no cure no pay). Lees meer in{" "}
                  <a
                    href="/blog/wat-kost-een-laptop-opschonen"
                    className="font-semibold text-blue-700 underline hover:text-blue-800"
                  >
                    Wat kost een laptop opschonen?
                  </a>
                </p>
              </div>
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