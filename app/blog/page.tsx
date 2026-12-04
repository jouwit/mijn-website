import type { Metadata } from "next";
import Header from "../../components/Header";

export const metadata: Metadata = {
  title:
    "Blog & IT-Tips | Computerhulp, Websites & Microsoft 365 | Jouw IT",
  description:
    "Praktische IT-tips, uitleg over laptop opschonen, websitebeheer en onafhankelijk Microsoft 365 & Azure advies voor particulieren en ondernemers in Overijssel, Gelderland en Noord-Brabant.",
};

const posts = [
  {
    slug: "wat-kost-een-laptop-opschonen",
    category: "Computerhulp & Laptop Service",
    date: "2 december 2026",
    readTime: "4 min leestijd",
    title: "Wat kost een laptop opschonen? Uitleg, richtprijzen & tips",
    excerpt:
      "Wordt je laptop steeds trager? Lees wat een grondige opschoonbeurt inhoudt, waar de kosten uit bestaan (€ 45/uur, no cure no pay) en hoe we helpen in Overijssel, Gelderland en Noord-Brabant.",
  },
  {
    slug: "microsoft-365-werkplekken-uitbesteden",
    category: "Zakelijk Advies • M365 & Azure",
    date: "4 december 2026",
    readTime: "5 min leestijd",
    title: "Microsoft 365 werkplekken uitbesteden: zo bereid je het goed voor",
    excerpt:
      "Overweeg je Microsoft 365 of Azure uit te besteden? Lees waar ondernemers in Overijssel, Gelderland en Noord-Brabant vaak te veel betalen en hoe onafhankelijk advies vooraf rust en grip geeft.",
  },
];

export default function BlogOverviewPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-200">
            KENNISBANK &amp; BLOG • JOUW IT
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Praktische IT-tips &amp; uitleg zonder vakjargon.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Handige artikelen over het sneller maken van je laptop,
            onafhankelijk Microsoft 365 &amp; Azure advies en het beheren en
            verbeteren van bestaande websites in Overijssel, Gelderland en
            Noord-Brabant.
          </p>
        </div>
      </section>

      {/* ARTIKELEN OVERZICHT */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-blue-700">
                    <span className="rounded-lg bg-blue-50 px-3 py-1">
                      {post.category}
                    </span>
                    <span className="text-slate-400">• {post.readTime}</span>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-700">
                    {post.title}
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 text-sm">
                  <span className="text-slate-400">{post.date}</span>
                  <span className="font-semibold text-blue-700">
                    Lees artikel →
                  </span>
                </div>
              </a>
            ))}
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