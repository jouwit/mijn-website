import type { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title:
    "Microsoft 365 werkplekken uitbesteden: wat levert het op? | Jouw IT",
  description:
    "Ontdek wanneer Microsoft 365 werkplekken uitbesteden slim is voor zzp'ers en klein MKB in Almelo, Enschede en Twente. Veilige e-mail, MFA, Intune en flexibel beheer zonder wurgcontracten.",
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Microsoft 365 werkplekken uitbesteden: wat levert het op voor jouw bedrijf?",
  description:
    "Uitleg over het uitbesteden van Microsoft 365 werkplekken, beveiliging (MFA & DMARC), kosten en flexibel beheer voor ondernemers in Twente.",
  datePublished: "2026-12-02",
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
            <span>Zakelijke IT &amp; Cloud (M365)</span>
            <span>•</span>
            <span>2 december 2026</span>
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Microsoft 365 werkplekken uitbesteden: wat levert het op?
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Veel zzp&apos;ers en kleinere bedrijven werken dagelijks met
            Outlook, Teams, OneDrive en SharePoint, maar laten het technische
            beheer en de beveiliging erbij inschieten. Lees wat professioneel
            Microsoft 365-beheer oplevert en hoe je het flexibel regelt.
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
              Door je Microsoft 365 werkplekken uit te besteden voorkom je
              datalekken, verkeerd ingestelde e-mail en verloren uren aan
              uitzoekwerk. Bij Jouw IT schakel je directe 2e lijn expertise in
              voor € 45 per uur (excl. btw) of een heldere projectprijs — zonder
              logge jaarcontracten.
            </p>
          </div>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Waarom standaard Microsoft 365 vaak niet veilig genoeg staat
            </h2>
            <p>
              Wanneer je zelf een Microsoft 365-licentie aanmaakt, werkt je
              e-mail meestal meteen. Toch blijven belangrijke
              beveiligingsinstellingen standaard uitgeschakeld of onvolledig
              ingericht:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-700">
              <li>
                <strong>Ontbrekende of zwakke MFA:</strong> Zonder goed
                ingestelde meervoudige verificatie en Conditional Access is één
                gelekt wachtwoord genoeg om in je zakelijke mailbox mee te
                lezen.
              </li>
              <li>
                <strong>E-mails die in de spam belanden:</strong> Zonder
                correcte SPF-, DKIM- en DMARC-records in je DNS worden jouw
                facturen en offertes sneller geweigerd door ontvangers.
              </li>
              <li>
                <strong>Onbeheerde laptops en telefoons:</strong> Wanneer een
                werk-laptop kwijtraakt of een medewerker uit dienst gaat, staan
                bedrijfsbestanden vaak nog lokaal zonder mogelijkheid om ze op
                afstand te wissen.
              </li>
              <li>
                <strong>Te dure of ongebruikte licenties:</strong> Veel
                ondernemers betalen maandelijks voor uitgebreidere pakketten dan
                ze daadwerkelijk gebruiken.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Wat regelen wij bij het uitbesteden van werkplekken?
            </h2>
            <p>
              Als lokale IT-partner voor ondernemers in Almelo, Enschede en
              elders in Twente richten we jouw digitale werkplek overzichtelijk
              en veilig in, afgestemd op de omvang van je bedrijf:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-slate-700">
              <li>
                <strong>Zakelijke e-mail &amp; domeinbeveiliging:</strong>{" "}
                Volledige inrichting van Exchange Online inclusief SPF, DKIM en
                DMARC.
              </li>
              <li>
                <strong>Modern Security &amp; Entra ID:</strong> Bescherming
                van bedrijfsaccounts met MFA, veilige wachtwoordregels en
                anti-phishing.
              </li>
              <li>
                <strong>Werkplekbeheer met Microsoft Intune:</strong> Nieuwe
                zakelijke laptops direct gebruiksklaar maken met de juiste
                apps, updates en schijfversleuteling.
              </li>
              <li>
                <strong>Teams, SharePoint &amp; OneDrive structuur:</strong> Een
                logische mappenstructuur en rechtenverdeling zodat iedereen bij
                de juiste bestanden kan — ook onderweg of vanuit huis.
              </li>
              <li>
                <strong>Zorgeloze migratie buiten kantoortijden:</strong> Stap
                je over vanaf een oude provider of losse webmail? We zetten
                e-mails en agenda&apos;s over in de avond of het weekend zodat je
                werkdag niet stilvalt.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Wat kost Microsoft 365 werkplekbeheer bij Jouw IT?
            </h2>
            <p>
              Grote ICT-bedrijven werken vaak met verplichte
              meerjarencontracten en vaste bedragen per werkplek per maand, ook
              als je wekenlang geen hulp nodig hebt. Bij{" "}
              <strong className="text-slate-900">Jouw IT</strong> houd je zelf
              de regie:
            </p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <span>Zakelijke IT &amp; M365 ondersteuning</span>
                  <strong className="text-slate-900">
                    € 45 per uur (excl. btw)
                  </strong>
                </li>
                <li className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <span>Nieuwe omgeving of e-mailmigratie</span>
                  <strong className="text-slate-900">
                    Vaste projectprijs vooraf mogelijk
                  </strong>
                </li>
                <li className="flex justify-between gap-4 border-b border-slate-200 pb-3">
                  <span>Inzetbaarheid</span>
                  <strong className="text-slate-900">
                    Avond, weekend &amp; in overleg &apos;s nachts
                  </strong>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Contractvorm</span>
                  <strong className="text-slate-900">
                    Flexibel, zonder wurgcontract
                  </strong>
                </li>
              </ul>
            </div>
            <p>
              Bekijk ook onze dienstenpagina{" "}
              <a
                href="/diensten/zakelijk"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Zakelijke IT &amp; Cloud (M365)
              </a>{" "}
              of het overzicht op onze{" "}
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
              Zakelijk sparren in Almelo, Enschede of Twente?
            </p>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              Maak jouw Microsoft 365 werkplekken veilig en overzichtelijk.
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Wil je laten controleren of je huidige M365-omgeving veilig staat
              of nieuwe werkplekken uitbesteden? Neem vrijblijvend contact op.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Vrijblijvend kennismaken →
              </a>
              <a
                href="/diensten/zakelijk"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Bekijk zakelijke oplossingen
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
                Websitebeheer • Computerhulp • Laptop Service • Advies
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
            <p>Websitebeheer • Computerhulp • Laptop Service • IT-Advies</p>
          </div>
        </div>
      </footer>
    </main>
  );
}