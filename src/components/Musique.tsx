export default function Musique() {
  return (
    <section id="musique" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16">
          <span className="section-tag">Ma vibration musicale</span>
          <h2 className="section-title max-w-xl">
            La musique comme<br />
            <span className="text-gold italic">soin intérieur</span>
          </h2>
          <div className="divider-line" />
        </div>

        <div className="space-y-6">

          {/* Voix de l'âme */}
          <div className="card-hover group">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <span className="tag">Bientôt disponible · 01/10/2026</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-warm-brown mb-1">Voix de l&apos;âme</h3>
                <p className="text-text-muted italic mb-5 text-sm">
                  Ce qui te fait vibrer dans la musique c&apos;est les textes inspirants ?
                </p>
                <p className="text-text-muted leading-relaxed mb-4">
                  J&apos;écris et je chante lorsque je suis traversée de tristesse, de doute ou encore de colère.
                  Ces chansons sont comme un livre ouvert sur mon intérieur, composées dans un état de vérité totale.
                  Une fois créées, elles possèdent le pouvoir d&apos;un puissant mantra. En les écoutant et en les chantant,
                  tu laisses la vie t&apos;apporter de la douceur là où ça fait mal.
                </p>
                <p className="text-text-muted leading-relaxed">
                  Écrire et chanter sont pour moi une mise à nu de mon âme. Ce talent, aussi fragile que délicat,
                  peut toucher le cœur de ceux qui m&apos;écouteront.
                </p>
              </div>
              <div className="bg-cream rounded-xl p-6 text-center border border-peach/30">
                <p className="text-xs text-text-muted uppercase tracking-widest mb-2">Accès à la playlist</p>
                <p className="price mb-1">50€</p>
                <p className="text-xs text-gold mb-5">Sortie approx. 01/10/2026</p>
                <button className="btn-primary w-full justify-center opacity-60 cursor-not-allowed" disabled>
                  Bientôt disponible
                </button>
                <p className="text-xs text-text-muted/60 mt-3">Découvre bientôt une chanson gratuite</p>
              </div>
            </div>
          </div>

          {/* Compo en conscience */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* Express'ion */}
            <div className="card-hover">
              <span className="tag mb-4 inline-block">Express&apos;ion</span>
              <h3 className="text-xl font-serif font-bold text-warm-brown mb-3">Un cadeau unique & personnalisé</h3>
              <p className="text-text-muted text-sm italic mb-4">
                Aïe, l&apos;anniversaire de ton ami est demain et tu n&apos;as rien acheté ?
              </p>
              <p className="text-text-muted leading-relaxed text-sm mb-6">
                Donne-moi le nom de la personne et le message que tu voudrais faire passer. Choisis le style
                de mélodie et je crée une mélodie unique que tu pourras offrir. Comme la création part de toi,
                tu seras assuré·e que la personne ne l&apos;aura jamais entendue.
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-cream-dark">
                <p className="price">15€</p>
                <a href="mailto:cindykate.creatricedelumiere@gmail.com?subject=Commande Express'ion" className="btn-primary text-sm px-5 py-2.5">
                  Commander
                </a>
              </div>
            </div>

            {/* Premium'usique */}
            <div className="card-hover">
              <span className="tag mb-4 inline-block">Premium&apos;usique</span>
              <h3 className="text-xl font-serif font-bold text-warm-brown mb-3">Une mélodie à capella pour toi</h3>
              <p className="text-text-muted text-sm italic mb-4">
                Tu veux ressentir de l&apos;émotion en écoutant une musique a capella ?
              </p>
              <p className="text-text-muted leading-relaxed text-sm mb-6">
                Tu veux intégrer des anecdotes ou un surnom particulier dans une mélodie ?
                J&apos;écris et je chante pour toi, une création sur-mesure avec toute l&apos;intention
                et la conscience que j&apos;y mets.
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-cream-dark">
                <p className="price">30€</p>
                <a href="mailto:cindykate.creatricedelumiere@gmail.com?subject=Commande Premium'usique" className="btn-primary text-sm px-5 py-2.5">
                  Commander
                </a>
              </div>
            </div>
          </div>

          {/* Créa assistée */}
          <div className="card bg-cream-dark/40 border-dashed border-peach/50">
            <div className="grid md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <span className="tag">Créa Assistée</span>
                  <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full">Gratuit</span>
                  <span className="text-xs text-text-muted/60">Sortie approx. 15/04/2026</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-warm-brown mb-3">Pour les jours où tu veux juste danser</h3>
                <p className="text-text-muted leading-relaxed text-sm mb-3">
                  Ici, je mets à ta disposition gratuitement des créations très spontanées. Contrairement à mes autres
                  volets musicaux, ce ne sont pas des morceaux que j&apos;écris ou que je chante moi-même, mais que je fais
                  émerger grâce à un outil payant de création assistée.
                </p>
                <p className="text-text-muted text-sm">
                  Pour ces jours où tu rumines et où tu aimerais juste lâcher le mental — viens danser sur des rythmes
                  endiablés : bachata, kizomba, reggaeton.
                </p>
              </div>
              <div className="text-center">
                <div className="flex gap-2 justify-center flex-wrap mb-4">
                  {["Bachata", "Kizomba", "Reggaeton"].map(g => (
                    <span key={g} className="text-xs bg-white/80 text-text-muted px-3 py-1.5 rounded-full border border-peach/30">{g}</span>
                  ))}
                </div>
                <button className="btn-ghost opacity-60 cursor-not-allowed text-sm" disabled>
                  Bientôt disponible
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
