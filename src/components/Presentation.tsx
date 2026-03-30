import Image from "next/image";

export default function Presentation() {
  return (
    <section id="presentation" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Photo */}
          <div className="relative order-2 lg:order-1">
            <div className="relative h-[580px] rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(196,130,26,0.15)]">
              <Image
                src="/images/cindy-about.jpg"
                alt="Cindy Kate"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-warm-brown/20 to-transparent" />
            </div>
            {/* Decorative dot grid */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle, #c4821a 1.5px, transparent 1.5px)',
                backgroundSize: '12px 12px'
              }}
            />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <span className="section-tag">Présentation</span>
            <h2 className="section-title mb-2">
              Salut, moi c&apos;est<br />
              <span className="text-gold italic">Cindy</span> mais tout le<br />
              monde m&apos;appelle Kate.
            </h2>
            <div className="divider-line" />

            <div className="space-y-5 text-text-muted leading-relaxed">
              <p>
                Je n&apos;ai rien de plus que toi. Je suis une âme dans un corps incarné. Dans cette vie,
                j&apos;ai déjà expérimenté pas mal de choses&nbsp;: les dégâts de l&apos;alcool, le regret maternel,
                la garde alternée d&apos;un enfant, le décès d&apos;un parent, le chagrin d&apos;un amour, la galère
                de l&apos;emploi, le burn-out, le viol conjugal, les tracas de santé, le manque de confiance
                en soi et les blocages en tout genre...
              </p>
              <p className="text-warm-brown font-medium">
                Aujourd&apos;hui je vais bien.
              </p>
              <p>
                Je suis une femme accomplie, épanouie dans sa vie de maman, dans son rôle d&apos;épouse,
                au milieu de ses amis et dans la vie professionnelle qu&apos;elle s&apos;est créée. Ce site en est
                la preuve.
              </p>
              <p>
                Ici, je te partage mon intérieur, la richesse de mes leçons de vie et les prismes qui
                créent mon alignement — toujours avec l&apos;authenticité et l&apos;hypersensibilité qui me
                caractérise tant.
              </p>
              <p>
                Je mets mon être à ta disposition afin de te guider vers une lumière aussi brillante
                que le diamant que tu es. Je n&apos;ai pas le pouvoir de changer ta vie, mais j&apos;ai celui
                de t&apos;apporter une écoute, de la bienveillance et des clés pour t&apos;apaiser.
              </p>
            </div>

            <p className="mt-8 font-serif italic text-gold text-xl">Avec tout mon amour. ✦</p>
          </div>
        </div>
      </div>
    </section>
  );
}
