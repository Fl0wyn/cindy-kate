export default function Podcasts() {
  return (
    <section id="podcasts" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <span className="section-tag">Mes podcasts</span>
          <h2 className="section-title max-w-xl">
            Mes espaces d&apos;échanges<br />
            <span className="text-gold italic">& de partage</span>
          </h2>
          <div className="divider-line" />
        </div>

        <div className="card-hover mb-6">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <span className="tag">Un Date Avec Kate</span>
                <span className="text-xs text-green-600 font-semibold bg-green-50 px-3 py-1 rounded-full">100% Gratuit</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-warm-brown mb-4">
                Ta dose hebdomadaire de lumière & de sincérité
              </h3>
              <p className="text-text-muted leading-relaxed mb-4">
                Après mon burn out, j&apos;ai eu envie de me lancer dans le bénévolat en répondant à une offre
                d&apos;animatrice radio. Je n&apos;avais vraiment aucune compétence en la matière mais cela ne m&apos;a pas
                arrêtée. J&apos;aimais particulièrement l&apos;idée de partager des choses avec le monde.
              </p>
              <p className="text-text-muted leading-relaxed mb-6">
                Une heure d&apos;émission hebdomadaire où je raconte, seule et sans musique, mes hauts et mes bas
                de la semaine. Viens te joindre aux centaines d&apos;auditeurs réguliers désireux de recevoir leur
                dose de lumière et de sincérité.
              </p>
              <a href="#" className="btn-primary">
                Écouter gratuitement
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: "1h", label: "Par épisode" },
                { val: "Hebdo", label: "Nouveau chaque semaine" },
                { val: "Solo", label: "Sans musique, sans invités" },
                { val: "0€", label: "Totalement gratuit" },
              ].map(s => (
                <div key={s.label} className="bg-cream rounded-xl p-4 text-center">
                  <p className="text-xl font-serif font-bold text-gold">{s.val}</p>
                  <p className="text-xs text-text-muted mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mon livre — dans la même section car lié à l'écriture */}
        <div id="livre" className="card-hover">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <span className="tag mb-4 inline-block">Mon Livre</span>
              <h3 className="text-2xl font-serif font-bold text-warm-brown mb-4">
                Un parcours initiatique vers la découverte de soi
              </h3>
              <p className="text-text-muted leading-relaxed mb-4">
                Un jour, j&apos;ai commencé à écrire mon histoire. Puis j&apos;ai écrit pendant des heures, des semaines
                et des mois. Rien ne m&apos;arrêtait. C&apos;était comme si mes doigts étaient contrôlés par une force
                invisible, traversés par l&apos;énergie incroyable du flow. Écrire était devenu ma thérapie après
                la chute.
              </p>
              <p className="text-text-muted leading-relaxed mb-6">
                Ce livre est une renaissance après le chaos. J&apos;y ai mis tous mes secrets, mes doutes, mes peurs,
                mais aussi mes joies et mes dépassements de soi. Considéré comme &ldquo;Feel Good&rdquo;, vous y trouverez
                mon être à l&apos;état pur ainsi que des clés de bien-être que j&apos;ai à cœur de partager.
              </p>
              <a href="mailto:cindykate.creatricedelumiere@gmail.com?subject=Notification sortie livre" className="btn-ghost">
                Me prévenir à la sortie
              </a>
            </div>

            <div className="space-y-3">
              {[
                { emoji: "📖", format: "Format Papier", date: "Sortie approx. 01/06/2026", available: false },
                { emoji: "🎧", format: "Format Audio", date: "Sortie approx. 01/09/2026", available: false },
                { emoji: "💻", format: "Format Numérique", date: "Disponible très prochainement", available: false },
              ].map(f => (
                <div key={f.format} className="bg-cream rounded-xl p-4 flex items-center gap-4">
                  <span className="text-2xl">{f.emoji}</span>
                  <div>
                    <p className="font-semibold text-warm-brown text-sm">{f.format}</p>
                    <p className="text-xs text-gold">{f.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
