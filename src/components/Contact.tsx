export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-tag">Mes espaces d&apos;échanges & de partages</span>
          <h2 className="section-title">
            Tu as trouvé<br />
            <span className="text-gold italic">ton bonheur ?</span>
          </h2>
          <div className="divider-line mx-auto" />
          <p className="section-subtitle mx-auto mb-10">
            Super ! Merci de prendre soin de toi et/ou des autres.
            Envoie-moi un mail de commande ou contacte-moi pour plus d&apos;infos.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <a
              href="tel:+33625017922"
              className="card-hover flex items-center gap-4 text-left group"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                📱
              </div>
              <div>
                <p className="text-xs text-text-muted uppercase tracking-widest mb-0.5">Téléphone</p>
                <p className="font-semibold text-warm-brown">06.25.01.79.22</p>
                <p className="text-xs text-text-muted/70">Envoie-moi un SMS, je te rappellerai</p>
              </div>
            </a>

            <a
              href="mailto:cindykate.creatricedelumiere@gmail.com"
              className="card-hover flex items-center gap-4 text-left group"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                ✉️
              </div>
              <div>
                <p className="text-xs text-text-muted uppercase tracking-widest mb-0.5">Email</p>
                <p className="font-semibold text-warm-brown text-sm break-all">cindykate.creatricedelumiere@gmail.com</p>
              </div>
            </a>
          </div>

          <a href="mailto:cindykate.creatricedelumiere@gmail.com" className="btn-primary text-base px-10 py-4">
            Envoyer un message
          </a>
        </div>
      </div>
    </section>
  );
}
