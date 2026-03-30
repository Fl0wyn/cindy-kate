import Image from "next/image";

export default function Soins() {
  return (
    <section id="soins" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <span className="section-tag">Soins & accompagnements</span>
          <h2 className="section-title max-w-xl">
            Pour toi,<br />
            <span className="text-gold italic">ici et maintenant</span>
          </h2>
          <div className="divider-line" />
        </div>

        <div className="space-y-8">

          {/* Présence du cœur */}
          <div className="card-hover overflow-hidden">
            <div className="grid lg:grid-cols-5 gap-0">
              <div className="lg:col-span-3 p-8 lg:p-10">
                <span className="tag mb-5 inline-block">La Présence du Cœur</span>
                <h3 className="text-3xl font-serif font-bold text-warm-brown mb-2">
                  Tu te sens submergé·e par une émotion, là, tout de suite ?
                </h3>
                <p className="text-gold italic mb-6 text-sm">Stress, colère, tristesse, peur...</p>

                <p className="text-text-muted leading-relaxed mb-4">
                  Il y a des moments où l&apos;émotion déborde. Une dispute, un message de trop, une situation
                  qui blesse… Ta tête s&apos;emballe, ton cœur s&apos;agite, tes larmes coulent malgré toi et tout
                  devient confus...
                </p>
                <p className="text-text-muted leading-relaxed mb-4">
                  Dans ces moments-là, attendre un rendez-vous thérapeutique dans trois semaines ne t&apos;aide pas.
                  Ce dont tu as besoin, c&apos;est d&apos;être accompagné·e <strong className="text-warm-brown">ici et maintenant</strong>, avec humanité
                  et lucidité.
                </p>
                <p className="text-text-muted leading-relaxed mb-8">
                  La &ldquo;Présence Du Cœur&rdquo; t&apos;apporte un échange à cœur ouvert sans délai pour apaiser ton émotion,
                  désamorcer les scénarios mentaux, changer de prisme et retrouver ta clarté mentale.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { label: "Pour qui ?", text: "Toi si tu traverses un moment émotionnellement intense. Toi si tu as besoin d'être écouté·e, soutenu·e et accompagné·e à distance. Toi si tu es prêt·e à cheminer vers un mieux-être." },
                    { label: "Comment ?", text: "Réponse sous 2h du lundi au vendredi de 8h à 17h. Échanges uniquement par SMS ou vocaux (max 10 min) — pas d'appel téléphonique. Aucune limite en temps ou en messages : on s'arrête quand l'émotion est redescendue." },
                  ].map(item => (
                    <div key={item.label} className="bg-cream rounded-xl p-4">
                      <p className="text-xs font-bold text-gold uppercase tracking-widest mb-2">{item.label}</p>
                      <p className="text-sm text-text-muted leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>

                <a href="mailto:cindykate.creatricedelumiere@gmail.com?subject=Présence du Cœur" className="btn-primary">
                  Découvrir l&apos;offre
                </a>
              </div>

              <div className="lg:col-span-2 bg-gradient-to-br from-gold-pale/30 to-peach/30 p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-5xl text-gold/20 font-serif leading-none mb-6">&ldquo;</p>
                <p className="font-serif italic text-warm-brown text-lg leading-relaxed mb-6">
                  Tu aimerais te confier à quelqu&apos;un mais tu n&apos;as personne à même de t&apos;aider ?
                  Et si j&apos;étais présente à 100% pour toi dès maintenant ?
                </p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { val: "2h", label: "Délai de réponse max" },
                    { val: "∞", label: "Sans limite de messages" },
                    { val: "5j", label: "Lun → Ven, 8h–17h" },
                  ].map(stat => (
                    <div key={stat.label} className="bg-white/60 rounded-xl p-3">
                      <p className="text-2xl font-serif font-bold text-gold">{stat.val}</p>
                      <p className="text-[10px] text-text-muted mt-1 leading-tight">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Soin de lumière */}
          <div className="card-hover overflow-hidden">
            <div className="grid lg:grid-cols-5 gap-0">
              <div className="lg:col-span-2 relative min-h-[350px] lg:min-h-0">
                <Image
                  src="/images/cindy-about.jpg"
                  alt="Soin de lumière - Cindy Kate"
                  fill
                  className="object-cover rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-warm-brown/10 rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none" />
              </div>

              <div className="lg:col-span-3 p-8 lg:p-10">
                <span className="tag mb-5 inline-block">Le Soin de Lumière</span>
                <h3 className="text-3xl font-serif font-bold text-warm-brown mb-2">
                  Tu ressens une douleur, une immense fatigue ou un déséquilibre ?
                </h3>
                <p className="text-gold italic mb-6 text-sm">Et si tu te laissais guider vers une réharmonisation de ton corps ?</p>

                <p className="text-text-muted leading-relaxed mb-4">
                  Formée aux soins holistiques, j&apos;ai développé une connexion unique me permettant de capter la
                  fréquence de l&apos;Univers. À travers mes mains, je ressens le flux de la vie et je le déverse sur
                  ton corps souffrant afin de mettre de la lumière et de l&apos;amour là où c&apos;est douloureux.
                </p>
                <p className="text-text-muted leading-relaxed mb-8">
                  Allongé·e, avec la musique méditative de ton choix, tu n&apos;as rien à faire d&apos;autre que te détendre.
                  L&apos;activité se passe principalement sur les corps astraux — il n&apos;y a quasiment jamais de contact
                  avec ton corps physique. Tout est dans l&apos;énergie de l&apos;invisible.
                </p>

                <div className="bg-gold/5 border border-gold/20 rounded-xl p-4 mb-8">
                  <p className="text-xs font-bold text-gold uppercase tracking-widest mb-2">Énergie d&apos;échange en conscience</p>
                  <p className="text-sm text-text-muted">
                    Règlement par virement instantané ou espèces. Les chèques ne sont pas acceptés.
                  </p>
                </div>

                <a href="mailto:cindykate.creatricedelumiere@gmail.com?subject=Soin de Lumière" className="btn-primary">
                  Réserver un soin
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
