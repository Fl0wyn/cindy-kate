export default function Footer() {
  const links = [
    { label: "Ma vibration musicale", href: "#musique" },
    { label: "Soins & accompagnements", href: "#soins" },
    { label: "Kits créatifs", href: "#kits" },
    { label: "Podcasts", href: "#podcasts" },
    { label: "Mon livre", href: "#livre" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-warm-brown text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <p className="text-2xl font-serif font-bold text-gold-light mb-1">Cindy Kate</p>
            <p className="text-gold/60 italic text-sm mb-5">Créatrice de lumière</p>
            <p className="text-white/40 text-sm leading-relaxed">
              Un espace sacré, intime et sincère pour des rencontres profondes avec soi-même.
              Entreprise humaine créée avec le cœur vers un mieux-être collectif.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold/60 mb-5">Navigation</p>
            <ul className="space-y-3">
              {links.map(l => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/50 hover:text-gold-light transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold/60 mb-5">Contact</p>
            <div className="space-y-3 text-sm text-white/50">
              <p>
                <a href="tel:+33625017922" className="hover:text-gold-light transition-colors">
                  06.25.01.79.22
                </a>
                <span className="block text-xs text-white/30 mt-0.5">SMS uniquement — je te rappellerai</span>
              </p>
              <p>
                <a href="mailto:cindykate.creatricedelumiere@gmail.com" className="hover:text-gold-light transition-colors break-all">
                  cindykate.creatricedelumiere@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Cindy Kate · SIRET 993742949 · Tous droits réservés
          </p>
          <p className="text-white/25 text-xs italic">Fait avec amour ✦</p>
        </div>
      </div>
    </footer>
  );
}
