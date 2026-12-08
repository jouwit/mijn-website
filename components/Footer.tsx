export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* KOLOM 1: MERK & KERNBOODSCHAP */}
          <div>
            <a
              href="/"
              className="inline-flex items-center gap-2 text-xl font-bold text-white"
            >
              <span>Jouw IT</span>
            </a>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Beheer en verbetering van bestaande websites (vanaf € 399),
              onafhankelijk Microsoft 365 &amp; Azure advies en betrouwbare
              computerhulp (€ 45/uur, geen voorrijkosten in Almelo e.o.).
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Geen nieuwe websitebouw &bull; Geen eigen M365-implementaties
            </p>
          </div>

          {/* KOLOM 2: DIENSTEN */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Diensten
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="/diensten/websites"
                  className="transition hover:text-white"
                >
                  Websitebeheer &amp; Verbetering
                </a>
              </li>
              <li>
                <a
                  href="/diensten/zakelijk"
                  className="transition hover:text-white"
                >
                  Microsoft 365 &amp; Azure Advies
                </a>
              </li>
              <li>
                <a
                  href="/diensten/computerhulp"
                  className="transition hover:text-white"
                >
                  Computerhulp &amp; Laptop Service
                </a>
              </li>
              <li>
                <a href="/tarieven" className="transition hover:text-white">
                  Tarieven &amp; Voorwaarden
                </a>
              </li>
            </ul>
          </div>

          {/* KOLOM 3: WERKGEBIED */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Werkgebied
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="/regio/twente"
                  className="font-medium text-slate-300 transition hover:text-white"
                >
                  Twente (Almelo, Enschede &amp; Hengelo)
                </a>
              </li>
              <li>
                <a
                  href="/regio/overijssel"
                  className="transition hover:text-white"
                >
                  Overijssel
                </a>
              </li>
              <li>
                <a
                  href="/regio/gelderland"
                  className="transition hover:text-white"
                >
                  Gelderland
                </a>
              </li>
              <li>
                <a
                  href="/regio/noord-brabant"
                  className="transition hover:text-white"
                >
                  Noord-Brabant
                </a>
              </li>
            </ul>
          </div>

          {/* KOLOM 4: INFORMATIE & CONTACT */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Informatie &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="/blog" className="transition hover:text-white">
                  Kennisbank &amp; Blog
                </a>
              </li>
              <li>
                <a href="/#contact" className="transition hover:text-white">
                  Contact &amp; Offerte aanvragen
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@jouwit.nl"
                  className="text-blue-400 transition hover:text-blue-300"
                >
                  info@jouwit.nl
                </a>
              </li>
              <li className="pt-1 text-xs text-slate-500">
                Ma–vr: 18:00 – 00:00
                <br />
                Za–zo: 08:00 – 18:00
              </li>
            </ul>
          </div>
        </div>

        {/* ONDERSTE BALK */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Jouw IT. Alle rechten voorbehouden.
          </p>
          <div className="flex flex-wrap gap-6">
            <a href="/privacy" className="transition hover:text-slate-300">
              Privacyverklaring
            </a>
            <a href="/voorwaarden" className="transition hover:text-slate-300">
              Algemene voorwaarden
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}