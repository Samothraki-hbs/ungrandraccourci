/**
 * Enveloppe un bloc pour qu’il apparaisse en fondu au défilement.
 *
 * AUCUN JavaScript : l’animation est entièrement décrite dans
 * `app/globals.css` et pilotée par le défilement lui-même
 * (`animation-timeline: view()`). Ce composant ne fait que poser la classe
 * et, éventuellement, décaler l’animation pour qu’une grille arrive en
 * cascade.
 *
 * Conséquence importante : un navigateur qui ne gère pas les timelines de
 * défilement (Firefox aujourd’hui) affiche le contenu normalement, sans
 * mouvement. Le contenu ne dépend jamais de l’animation pour être lisible —
 * c’est la raison d’être de ce choix, après qu’une version à base
 * d’IntersectionObserver a laissé toute la page à `opacity: 0`.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  /**
   * Décalage de la cascade, en points de pourcentage de la plage
   * d’animation (et non en millisecondes : une timeline de défilement se
   * mesure en progression, pas en temps).
   */
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={`reveal ${className}`}
      style={
        delay
          ? ({ "--reveal-shift": `${delay}%` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
