/**
 * The continuous luxury environment behind everything after the hero.
 * One fixed image layer + pure-CSS atmosphere: readability veil, breathing
 * glow, slow diagonal light sweep, and three independent glitter layers.
 * All motion is transform/opacity only (GPU-composited), and everything
 * stops under prefers-reduced-motion via the global reduce rules.
 */
export default function AmbientBackground() {
  return (
    <div className="ambient-root" aria-hidden="true">
      <div className="ambient-img" />
      <div className="ambient-atmo" />
      <div className="ambient-veil" />
      <div className="ambient-glow" />
      <div className="ambient-sweep" />
      <div className="glitter glitter-1" />
      <div className="glitter glitter-2" />
      <div className="glitter glitter-3" />
      <div className="ambient-vignette" />
    </div>
  );
}
