import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title:
    "Onafhankelijk IT-Advies (Microsoft 365 & Azure) | Overijssel, Gelderland & Noord-Brabant",
  description:
    "Onafhankelijk IT-advies over Microsoft 365 en Azure in Overijssel, Gelderland en Noord-Brabant. Wij analyseren, stellen gerichte vragen en leveren een helder adviesrapport voor jouw uitvoerende partij.",
};

const adviceSteps = [
  {
    title: "1. Bedrijf en huidige situatie onder de loep",
    description:
      "We bespreken hoe jouw organisatie werkt en hoe de huidige Microsoft 365- of Azure-omgeving erbij staat, zonder commerciële belangen in licenties of implementatie.",
  },
  {
    title: "2. Gerichte vragen & knelpunten scherpstellen",
    description:
      "We stellen gerichte vragen over veiligheid, rechten, kosten, samenwerking en toekomstige plannen om boven tafel te krijgen wat er écht speelt.",
  },
  {
    title: "3. Concreet adviesrapport voor uitvoering",
    description:
      "Je ontvangt een helder adviesoverzicht en een gerichte vragenlijst waarmee je direct het gesprek aangaat met de partij die de uitvoering voor je gaat doen.",
  },
];

export default function AdviesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            ONAFHANKELIJK IT-ADVIES • MICROSOFT 365 &amp; AZURE
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Eerst helder advies en de juiste vragen, daarna laten uitvoeren.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Voor ondernemers in Overijssel, Gelderland en Noord-Brabant nemen
            wij de Microsoft 365- en Azure-situatie onder de loep en geven we
            onafhankelijk advies wat er moet gebeuren. Wij voeren zelf geen
            wijzigingen of implementaties uit: ons advies neem je mee naar jouw
            uitvoerende partij.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Adviesgesprek plannen →
            </a>
            <a
              href="/diensten/zakelijk"
              className="rounded-xl border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Bekijk M365 &amp; Azure advies
            </a>
          </div>
        </div>
      </section>

      {/* WERKWIJZE */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {adviceSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <h2 className="text-xl font-bold text-slate-900">
                  {step.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Overijssel • Gelderland • Noord-Brabant
            </p>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              Duidelijkheid voordat je een uitvoerende partij inschakelt.
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Neem contact op voor een vrijblijvende kennismaking en ontdek hoe
              wij jouw vragen en wensen scherp op papier zetten.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Neem contact op →
              </a>
              <a
                href="/tarieven"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Bekijk tarieven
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