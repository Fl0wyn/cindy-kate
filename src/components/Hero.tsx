import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-gold-pale/30 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-peach/20 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Text side */}
          <div className="animate-fade-up">
            <span className="section-tag">Bienvenue ✦</span>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-warm-brown leading-[0.95] mb-4 tracking-tight">
              Cindy<br />
              <span className="text-gold italic">Kate</span>
            </h1>
            <p className="text-xl font-serif italic text-text-muted mb-8 tracking-wide">
              Créatrice de lumière
            </p>
            <div className="w-12 h-px bg-gold mb-8" />
            <p className="text-text-muted leading-relaxed text-base mb-10 max-w-md">
              Je t&apos;ouvre une porte intime et sincère où chaque note, chaque mot, chaque vibration vient du cœur.
              Un espace sacré pour des rencontres profondes avec toi-même, tes émotions et tes parts d&apos;ombre.
            </p>
            <p className="font-serif italic text-gold text-lg mb-10">
              &ldquo;Expérimente l&apos;authenticité & choisis ta souveraineté !&rdquo;
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#presentation" className="btn-primary">
                Découvrir mon univers
              </a>
              <a href="#contact" className="btn-ghost">
                Me contacter
              </a>
            </div>
          </div>

          {/* Photo side */}
          <div className="relative flex justify-center lg:justify-end animate-fade-in">
            {/* Decorative frame */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] border border-gold/20" />
              <div className="absolute -inset-8 rounded-[2.5rem] border border-gold/10" />
              <div className="relative w-[340px] h-[440px] md:w-[400px] md:h-[520px] rounded-[2rem] overflow-hidden shadow-[0_30px_80px_rgba(196,130,26,0.2)]">
                <Image
                  src="/images/cindy-hero.jpg"
                  alt="Cindy Kate - Créatrice de lumière"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-3 shadow-lg border border-peach/30">
                <p className="text-xs text-text-muted font-medium">Formatée par</p>
                <p className="text-sm font-bold text-warm-brown font-serif">Les chemins de soi-e</p>
                <p className="text-xs text-gold">2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent animate-pulse" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-gold/50">Scroll</span>
      </div>
    </section>
  );
}
