import Image from "next/image";

export default function Kits() {
  return (
    <section id="kits" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <span className="section-tag">Kits de création thérapeutique</span>
          <h2 className="section-title max-w-xl">
            Libère-toi par<br />
            <span className="text-gold italic">la créativité</span>
          </h2>
          <div className="divider-line" />
        </div>

        {/* Illustration */}
        <div className="relative h-56 md:h-72 rounded-2xl overflow-hidden mb-10 shadow-lg">
          <Image
            src="/images/kit-illustration.jpg"
            alt="Kits créatifs thérapeutiques - Avec intention & amour"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-warm-brown/60 via-warm-brown/20 to-transparent" />
          <div className="absolute inset-0 flex items-center px-10 md:px-16">
            <div>
              <p className="text-white/70 text-xs uppercase tracking-[0.3em] mb-2">Conçus</p>
              <p className="text-white text-3xl md:text-4xl font-serif font-bold italic">avec intention & amour</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">

          {/* Kit libération */}
          <div className="card-hover flex flex-col">
            <div className="flex items-start justify-between mb-5">
              <span className="tag">Kit de Libération Émotionnelle</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-warm-brown mb-2">
              Tu en as plein la tête et tu souhaites que ça s&apos;arrête ?
            </h3>
            <p className="text-gold italic text-sm mb-5">
              Et si on te libérait l&apos;esprit de manière ludique et créative ?
            </p>

            <p className="text-text-muted leading-relaxed text-sm mb-4">
              Parfois, oser reconnaître ce que l&apos;on ressent semble impossible. On entend cette petite voix au fond
              de nous, mais on la juge, on l&apos;ignore, on la rejette. À force de la faire taire, le corps enregistre,
              et un désamour de soi peut s&apos;installer.
            </p>
            <p className="text-text-muted leading-relaxed text-sm mb-6">
              Le kit de libération émotionnelle est un espace sacré à t&apos;offrir. Un support conscient pour mettre
              en lumière ce qui reste dans l&apos;ombre de manière créative&nbsp;: en touchant, en collant, en découpant,
              en écoutant, en sentant... Derrière ta commande, je me relie à l&apos;intention, j&apos;écoute l&apos;énergie et
              je compose en conscience.
            </p>

            <div className="bg-cream rounded-xl p-4 mb-6 text-sm">
              <p className="font-semibold text-warm-brown mb-2 text-xs uppercase tracking-widest">Contenu du kit</p>
              <ul className="space-y-1 text-text-muted">
                {["Papiers de scrapbooking", "Die cuts & rubans", "Embellissements", "Colle & accessoires"].map(i => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold inline-block flex-shrink-0" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex items-center justify-between pt-5 border-t border-cream-dark">
              <div>
                <p className="price">29€</p>
                <p className="text-xs text-text-muted">+ frais de port</p>
              </div>
              <a href="mailto:cindykate.creatricedelumiere@gmail.com?subject=Commande Kit Libération Émotionnelle" className="btn-primary">
                Commander
              </a>
            </div>
          </div>

          {/* Kit transformation */}
          <div className="card-hover flex flex-col ring-1 ring-gold/20">
            <div className="flex items-start justify-between mb-5">
              <span className="tag">Kit de Transformation Lumineuse</span>
              <span className="text-xs bg-gold text-white font-bold px-3 py-1 rounded-full">Le +</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-warm-brown mb-2">
              Tu es motivé·e à vivre dans la paix mais tu ne sais pas comment ?
            </h3>
            <p className="text-gold italic text-sm mb-5">
              Et si on activait ensemble ton pouvoir de manifestation ?
            </p>

            <p className="text-text-muted leading-relaxed text-sm mb-4">
              Cette offre fonctionne exactement sur le même modèle que le kit de libération émotionnelle,
              mais va au-delà. L&apos;Univers n&apos;aime pas le vide, c&apos;est pourquoi j&apos;ai développé ma première idée
              en me disant&nbsp;: &ldquo;Et si on choisissait ce qu&apos;on voulait mettre à la place de ce qu&apos;on vient
              de libérer ?&rdquo;
            </p>
            <p className="text-text-muted leading-relaxed text-sm mb-6">
              Amour, joie, paix, douceur, tout est possible maintenant que tu as nettoyé ce qui te pesait !
              Ensemble, on appelle les hautes vibrations, on manifeste ce que ton âme crie.
            </p>

            <div className="bg-cream rounded-xl p-4 mb-6 text-sm">
              <p className="font-semibold text-warm-brown mb-2 text-xs uppercase tracking-widest">Contenu du kit</p>
              <ul className="space-y-1 text-text-muted">
                {["2× plus de papiers de scrapbooking", "Sélection premium de die cuts", "Rubans & embellissements", "Guide de transformation inclus"].map(i => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold inline-block flex-shrink-0" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex items-center justify-between pt-5 border-t border-cream-dark">
              <div>
                <p className="price">49€</p>
                <p className="text-xs text-text-muted">+ frais de port</p>
              </div>
              <a href="mailto:cindykate.creatricedelumiere@gmail.com?subject=Commande Kit Transformation Lumineuse" className="btn-primary">
                Commander
              </a>
            </div>
          </div>
        </div>

        {/* Options sensorielles */}
        <div className="card border-dashed border-peach/60 bg-white/50">
          <h4 className="font-serif font-bold text-warm-brown text-xl mb-2">Options sensorielles</h4>
          <p className="text-xs text-text-muted mb-6 italic">Vendues uniquement avec l&apos;achat des kits de création thérapeutique</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { emoji: "🎵", title: "Mélodie +25€", desc: "Reçois une chanson écrite et chantée par mes soins à écouter pendant ta création, et en illimité après." },
              { emoji: "🌿", title: "Olfactive", desc: "Reçois un échantillon de la nature parfumé avec une huile essentielle stoppant le mental. *Déconseillé aux femmes enceintes et enfants < 6 ans." },
              { emoji: "🍬", title: "Gustative", desc: "Reçois une boîte de pastilles Fleur de Bach locale, à choisir parmi plusieurs maux et goûts (tarif magasin, aucun surcoût)." },
            ].map(opt => (
              <div key={opt.title} className="bg-cream rounded-xl p-5">
                <p className="text-2xl mb-3">{opt.emoji}</p>
                <p className="font-semibold text-warm-brown text-sm mb-2">{opt.title}</p>
                <p className="text-xs text-text-muted leading-relaxed">{opt.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted/60 mt-4 italic">
            Règlements acceptés : virement instantané ou espèces. Les chèques ne sont pas acceptés.
          </p>
        </div>

      </div>
    </section>
  );
}
