import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title:
    "Computerhulp & Laptop Service | € 45/uur, No Cure No Pay | Overijssel, Gelderland & Noord-Brabant",
  description:
    "Persoonlijke computerhulp, laptop opschonen en ondersteuning in Overijssel, Gelderland en Noord-Brabant of op afstand. Helder uurtarief van € 45/uur (incl. btw), no cure no pay op softwareproblemen — ook 's avonds en in het weekend.",
};

const computerhulpServices = [
  {
    title: "Laptop & PC Grondig Opschonen",
    description:
      "We maken trage laptops en computers weer merkbaar vlotter door opstartprogramma's, overbodige software, browser-vervuiling en tijdelijke bestanden op te ruimen met behoud van jouw bestanden.",
  },
  {
    title: "Windows, Updates & Foutmeldingen",
    description:
      "Vastgelopen Windows-updates, vreemde foutmeldingen, blauwe schermen of vastlopende programma's pakken we gericht en begrijpelijk voor je aan.",
  },
  {
    title: "Wifi, Printers, Mail & Back-ups",
    description:
      "Hulp bij het instellen en verbeteren van thuiswifi, netwerkprinters, zakelijke of privé-e-mail en veilige back-ups zodat je belangrijke foto's en documenten goed beschermd zijn.",
  },
  {
    title: "Eerlijk Advies bij Trage Hardware",
    description:
      "Blijkt een toestel echt aan vervanging of een upgrade toe te zijn, dan zeggen we dat eerlijk vooraf en geven we onafhankelijk advies waar je op moet letten.",
  },
];

export default function ComputerhulpPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            COMPUTERHULP &amp; LAPTOP SERVICE • € 45/UUR • NO CURE NO PAY
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Snelle, begrijpelijke computerhulp zonder wachttijd of vakjargon.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Loopt je laptop vast, is je pc traag of lukt het niet om wifi,
            printers of back-ups goed in te stellen? Wij helpen in
            Overijssel, Gelderland en Noord-Brabant of op afstand — ook in de
            avonduren en in het weekend.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#contact"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
            >
              Direct hulp aanvragen →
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

      {/* DIENSTEN */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Waarmee we je helpen
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Praktische hulp voor laptop, pc en thuisnetwerk.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Geen dagenlange inname bij een winkel met onduidelijke kosten. Je
              betaalt € 45 per uur (inclusief btw) en op softwareproblemen geldt
              no cure, no pay.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {computerhulpServices.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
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

          {/* TARIEF & WERKGEBIED BLOK */}
          <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Heldere afspraken voor computerhulp
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Uurtarief
                </p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">
                  € 45 / uur
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Inclusief 21% btw
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Garantie
                </p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">
                  No cure, no pay
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Op softwareproblemen
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Bereikbaarheid
                </p>
                <p className="mt-2 text-base font-bold text-slate-900">
                  Avond &amp; weekend
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Ma–vr 18:00–00:00 &amp; za–zo 08:00–18:00
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Werkgebied
                </p>
                <p className="mt-2 text-base font-bold text-slate-900">
                  Overijssel, Gelderland &amp; Noord-Brabant
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  En op afstand mogelijk
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Hulp in Overijssel, Gelderland of Noord-Brabant?
            </p>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              Laat je laptop of pc weer snel en betrouwbaar draaien.
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Neem vrijblijvend contact op met een korte omschrijving van het
              probleem, dan laten we snel weten hoe we je kunnen helpen.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Afspraak of hulp aanvragen →
              </a>
              <a
                href="/blog/wat-kost-een-laptop-opschonen"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Lees: Wat kost een laptop opschonen?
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