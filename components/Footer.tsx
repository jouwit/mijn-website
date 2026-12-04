export default function Footer() {
  return (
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
              <a
                href="/regio/overijssel"
                className="transition hover:text-white"
              >
                Overijssel
              </a>
              <span>•</span>
              <a
                href="/regio/gelderland"
                className="transition hover:text-white"
              >
                Gelderland
              </a>
              <span>•</span>
              <a
                href="/regio/noord-brabant"
                className="transition hover:text-white"
              >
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
  );
}