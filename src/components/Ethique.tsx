"use client";

import { useState } from "react";

export default function Ethique() {
  const [open, setOpen] = useState(false);

  return (
    <section className="py-16 bg-white border-t border-cream-dark">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-8">
          <h3 className="text-xl font-serif font-bold text-warm-brown mb-2">Charte Éthique</h3>
          <p className="text-sm text-text-muted max-w-xl mx-auto">
            Les offres proposées constituent un accompagnement vers un mieux-être. Elles ne s&apos;apparentent
            en aucun cas à un acte médical, paramédical ou thérapeutique au sens propre du terme.
          </p>
        </div>

        <div className="flex justify-center mb-6">
          <button
            onClick={() => setOpen(!open)}
            className="text-gold text-sm font-medium hover:underline flex items-center gap-2"
          >
            {open ? "Masquer" : "Lire la charte éthique complète"}
            <span className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>↓</span>
          </button>
        </div>

        {open && (
          <div className="bg-cream rounded-2xl p-8 space-y-4 text-sm text-text-muted leading-relaxed">
            <p>
              Les offres <em>Présence du Cœur, Soin de Lumière, Kit de libération émotionnelle, Kit de transformation lumineuse, Voix de l&apos;âme</em> sont des prestations de coaching holistique qui constituent un accompagnement vers un mieux-être. Bien qu&apos;elles invitent les personnes à l&apos;éveil des consciences pour une vie plus alignée, elles ne s&apos;apparentent en aucun cas à un acte médical, paramédical ou thérapeutique au sens propre du terme.
            </p>
            <p>
              La prestation est dispensée par une professionnelle diplômée en 2025 et formée en continu durant un an par l&apos;école <strong className="text-warm-brown">&ldquo;Les chemins de soi-e&rdquo;</strong>. L&apos;accompagnante exerce dans le respect strict de son cadre de compétences, de ses obligations professionnelles et de sa formation.
            </p>
            <p>
              Elle s&apos;engage au respect du secret professionnel concernant les informations qui lui parviendront. Les échanges tenus dans le cadre de l&apos;exercice sont strictement confidentiels et ont pour seul intérêt l&apos;amélioration de l&apos;état émotionnel du demandeur.
            </p>
            <p>
              L&apos;accompagnement repose sur une relation de respect, d&apos;écoute, de bienveillance et de non-jugement. En cas de non-respect du demandeur, l&apos;accompagnante se réserve le droit de clôturer sans délai la commande.
            </p>
            <p>
              Il est rappelé que ces outils sont avant tout une démarche d&apos;accompagnement, non une obligation de résultat. Aucun résultat, performance ou transformation spécifique ne saura être garanti. L&apos;accompagnante s&apos;engage à fournir un temps d&apos;écoute, de présence, de guidance ou de soin dans le cadre défini.
            </p>
            <p>
              La responsabilité de l&apos;accompagnante ne saurait être engagée en cas d&apos;absence de résultats, en cas de problème de santé lié aux huiles essentielles utilisées (déconseillées aux femmes enceintes et enfants de moins de 6 ans) ou aux pastilles de Fleur de Bach. Le demandeur demeure pleinement responsable de ses décisions, actions et engagements personnels.
            </p>
            <p className="text-xs text-text-muted/60 pt-4 border-t border-peach/30">
              Les prestations sont proposées par l&apos;ENTREPRISE CINDY KATE légalement déclarée sous le n° SIRET : <strong>993742949</strong>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
