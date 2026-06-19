/**
 * Layered, animated futuristic background. Pure CSS/Tailwind (no canvas) so
 * it's cheap. Sits furthest back (-z-20); the particle canvas renders on top.
 *
 * Layers (back → front):
 *   1. Deep radial vignette
 *   2. Two drifting mesh-gradient blobs (accent + accent-2)
 *   3. A perspective "grid floor" anchored to the bottom, scrolling toward you
 *   4. A faint top grid + horizon glow line
 */
export default function Background3D() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-bg"
    >
      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgb(var(--accent)/0.10),transparent_55%)]" />

      {/* Drifting mesh blobs */}
      <div className="absolute -left-40 top-10 h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[140px] animate-glow-pulse" />
      <div
        className="absolute -right-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-accent-2/20 blur-[150px] animate-glow-pulse"
        style={{ animationDelay: '2.5s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[130px] animate-glow-pulse"
        style={{ animationDelay: '4s' }}
      />

      {/* Faint top grid */}
      <div className="cyber-grid absolute inset-x-0 top-0 h-1/3 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      {/* Perspective grid floor */}
      <div className="absolute inset-x-0 bottom-0 h-[55vh] [perspective:600px]">
        <div
          className="cyber-grid absolute inset-0 origin-bottom animate-grid-move opacity-50 [transform:rotateX(72deg)] [mask-image:linear-gradient(to_top,black_10%,transparent_85%)]"
        />
      </div>

      {/* Horizon glow line */}
      <div className="absolute inset-x-0 bottom-[55vh] h-px bg-accent/40 shadow-[0_0_40px_8px_rgb(var(--accent)/0.35)]" />
    </div>
  )
}
