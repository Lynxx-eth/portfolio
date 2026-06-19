/**
 * A pure-CSS 3D wireframe cube that slowly rotates. Six neon-bordered faces
 * positioned in 3D space. Decorative — sits behind/around hero content.
 *
 * @param {number} size - cube edge length in px
 * @param {string} className - extra positioning classes
 */
export default function WireframeCube({ size = 200, className = '' }) {
  const half = size / 2
  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ]

  return (
    <div
      className={`[perspective:900px] ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div
        className="relative h-full w-full animate-cube-spin preserve-3d"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {faces.map((transform, i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-lg border border-accent/40 bg-accent/5 shadow-[inset_0_0_30px_rgb(var(--accent)/0.15)] backdrop-blur-sm"
            style={{ transform }}
          >
            {/* Diagonal wire detail */}
            <div className="absolute inset-0 overflow-hidden rounded-lg opacity-50">
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-accent/30" />
              <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-accent-2/30" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
