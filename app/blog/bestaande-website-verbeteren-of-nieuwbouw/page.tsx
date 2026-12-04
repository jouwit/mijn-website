import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title:
    "Bestaande website verbeteren of nieuwbouw? Zo maak je de juiste keuze (2026)",
  description:
    "Twijfel je tussen je bestaande website verbeteren of een compleet nieuwe website laten bouwen? Lees wanneer optimalisatie, snelheid en SEO slimmer en goedkoper zijn dan nieuwbouw.",
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Bestaande website verbeteren of nieuwbouw? Zo maak je de juiste keuze (2026)",
  description:
    "Praktische uitleg wanneer je een bestaande bedrijfswebsite beter kunt beheren, versnellen en optimaliseren in plaats van te investeren in dure nieuwbouw.",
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

export default function BestaandeWebsiteVerbeterenPost() {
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
            name: "Bestaande website verbeteren of nieuwbouw?",
            url: "https://jouwit.nl/blog/bestaande-website-verbeteren-of-nieuwbouw",
          },
        ]}
      />

      <Header />

      {/* ARTIKEL HEADER */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-blue-300">
            <a href="/blog" className="hover:underline">
              ← Terug naar blog
            </a>
            <span>•</span>
            <span>WEBSITEBEHEER &amp; SEO</span>
            <span>•</span>
            <span>4 december 2026</span>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight md:text-5xl">
            Bestaande website verbeteren of nieuwbouw? Zo maak je de juiste
            keuze
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Veel ondernemers krijgen bij een trage website of tegenvallende
            Google-posities meteen het advies om een volledig nieuwe website te
            laten bouwen. In de praktijk is gerichte optimalisatie van je
            bestaande website vaak sneller, goedkoper en veiliger voor je
            vindbaarheid.
          </p>
        </div>
      </section>

      {/* ARTIKEL INHOUD */}
      <article className="py-20">
        <div className="mx-auto max-w-3xl space-y-12 px-6 leading-8 text-slate-700">
          {/* DIRECT ANTWOORD VOOR AEO */}
          <div className="rounded-3xl border border-blue-200 bg-blue-50/70 p-7 text-slate-800">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Kort antwoord
            </p>
            <p className="mt-2 text-base leading-7">
              <strong>
                Een bestaande website verbeteren is bijna altijd de betere keuze
              </strong>{" "}
              wanneer de basisstructuur nog klopt, je domein al autoriteit in
              Google heeft opgebouwd en de problemen vooral zitten in
              laadsnelheid, verouderde teksten, achterstallig onderhoud of
              matige vindbaarheid. Nieuwbouw is pas nodig als het systeem
              technisch niet meer veilig te onderhouden is of je bedrijfsmodel
              volledig verandert.
            </p>
          </div>

          {/* SECTIE 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Waarom nieuwbouw vaak een dure omweg is
            </h2>
            <p>
              Een nieuwe website laten bouwen kost al snel duizenden euro&apos;s
              en maanden doorlooptijd. Bovendien kleven er drie risico&apos;s aan
              een complete herbouw die vaak onderschat worden:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Verlies van opgebouwde Google-posities:</strong> Als
                URL&apos;s, koppen of interne links veranderen zonder waterdichte
                doorverwijzingen (301-redirects), zakt je organische verkeer na
                livegang vaak flink weg.
              </li>
              <li>
                <strong>Het echte probleem blijft bestaan:</strong> Een nieuw
                jasje zonder technische SEO, snelle laadtijden en heldere
                teksten levert nog steeds geen extra aanvragen op.
              </li>
              <li>
                <strong>Geen doorlopend beheer na oplevering:</strong> Veel
                bouwers leveren een website op, waarna updates, back-ups en
                conversieverbetering alsnog blijven liggen.
              </li>
            </ul>
          </section>

          {/* SECTIE 2 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              5 signalen dat jouw bestaande website prima te optimaliseren is
            </h2>
            <p>
              Herken je één of meer van onderstaande punten? Dan haal je met
              gericht{" "}
              <a
                href="/diensten/websites"
                className="font-semibold text-blue-700 underline hover:text-blue-800"
              >
                websitebeheer en optimalisatie
              </a>{" "}
              meer rendement uit wat je al hebt staan:
            </p>
            <ol className="list-decimal space-y-3 pl-6">
              <li>
                <strong>Je website laadt traag op mobiel of desktop:</strong>{" "}
                Vaak op te lossen met afbeeldingen comprimeren, caching,
                opschonen van zware plug-ins en betere hostinginstellingen.
              </li>
              <li>
                <strong>Je staat wel in Google, maar op pagina 2 of 3:</strong>{" "}
                Je domein heeft al vertrouwen opgebouwd. Met scherpere
                paginatitels, betere structuur en regionale focus stijg je vaak
                al snel naar pagina 1.
              </li>
              <li>
                <strong>De teksten sluiten niet meer aan op je aanbod:</strong>{" "}
                Pagina&apos;s herschrijven en aanvullen met duidelijke
                antwoorden op klantvragen werkt direct voor zowel Google als
                AI-zoekmachines.
              </li>
              <li>
                <strong>Updates en beveiliging lopen achter:</strong> Een
                grondige technische opschoningsbeurt en vast maandelijks
                onderhoud maken je bestaande site weer veilig en stabiel.
              </li>
              <li>
                <strong>Je mist inzicht in wat bezoekers doen:</strong> Door
                conversiemeting en duidelijke call-to-actions toe te voegen,
                haal je meer aanvragen uit hetzelfde aantal bezoekers.
              </li>
            </ol>
          </section>

          {/* VERGELIJKINGSTABEL */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Bestaande website verbeteren vs. nieuwbouw in één oogopslag
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-4 py-3.5 font-semibold">Onderdeel</th>
                    <th className="px-4 py-3.5 font-semibold">
                      Bestaande site verbeteren
                    </th>
                    <th className="px-4 py-3.5 font-semibold">Nieuwbouw</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      Doorlooptijd
                    </td>
                    <td className="px-4 py-3.5">Dagen tot enkele weken</td>
                    <td className="px-4 py-3.5">Vaak 2 tot 4 maanden</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      Google-waarde behouden
                    </td>
                    <td className="px-4 py-3.5">
                      Ja, je bouwt direct voort op bestaande URL&apos;s
                    </td>
                    <td className="px-4 py-3.5">
                      Risico op tijdelijke terugval bij migratie
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      Investering
                    </td>
                    <td className="px-4 py-3.5">
                      Beheersbaar en stap voor stap uit te breiden
                    </td>
                    <td className="px-4 py-3.5">Hoge eenmalige startkosten</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      Beste keuze wanneer
                    </td>
                    <td className="px-4 py-3.5">
                      Techniek is nog te onderhouden, maar snelheid, SEO of
                      inhoud blijft achter
                    </td>
                    <td className="px-4 py-3.5">
                      Systeem is end-of-life of je start een volledig nieuwe
                      propositie
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTIE 3 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Wanneer is een nieuwe website wél verstandig?
            </h2>
            <p>
              Eerlijkheid staat voorop: soms is doorgaan met een oude website
              juist zonde van je budget. Dat geldt vooral wanneer je website
              draait op verouderde maatwerkcode zonder documentatie, niet meer
              veilig te updaten is naar moderne PHP- of systeemversies, of op
              mobiele schermen fundamenteel vastloopt.
            </p>
            <p>
              Omdat <strong>Jouw IT zelf geen nieuwe websites bouwt</strong>,
              krijg je bij ons altijd een objectieve blik: we kijken eerst wat
              we uit je huidige website kunnen halen. Is nieuwbouw toch
              verstandiger, dan zeggen we dat eerlijk zodat je gericht een
              bouwer kunt kiezen.
            </p>
          </section>

          {/* VEELGESTELDE VRAGEN (AEO) */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Veelgestelde vragen
            </h2>
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  Kan ik mijn bestaande website laten versnellen zonder dat het
                  ontwerp verandert?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Ja. Door afbeeldingen te optimaliseren, overbodige scripts en
                  plug-ins te verwijderen en caching goed in te regelen, wordt je
                  website merkbaar sneller terwijl de uitstraling behouden
                  blijft.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  Wat kost het om een bestaande website te laten beheren en
                  verbeteren?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Bij Jouw IT werken we met heldere afspraken voor technisch
                  onderhoud, SEO-optimalisatie en contentupdates zonder lange
                  wurgcontracten. Bekijk onze actuele mogelijkheden op de{" "}
                  <a
                    href="/tarieven"
                    className="font-semibold text-blue-700 underline"
                  >
                    tarievenpagina
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* CTA BLOK */}
          <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl shadow-blue-900/15 md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">
              Benieuwd wat er uit jouw bestaande website te halen valt?
            </h2>
            <p className="mt-3 leading-7 text-blue-100">
              We kijken vrijblijvend met je mee naar snelheid, onderhoud en
              vindbaarheid in Overijssel, Gelderland, Noord-Brabant of op
              afstand.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="/#contact"
                className="rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Vraag een vrijblijvende check aan →
              </a>
              <a
                href="/diensten/websites"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Bekijk websitebeheer &amp; verbetering
              </a>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}