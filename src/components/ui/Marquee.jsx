/**
 * Infinite horizontal marquee. Renders the item list twice and translates
 * the track by -50% so it loops seamlessly. Pauses on hover.
 *
 * @param {Array} items - data to render
 * @param {Function} renderItem - (item, index) => node
 * @param {number} speed - seconds per loop
 * @param {boolean} reverse - scroll direction
 */
export default function Marquee({
  items,
  renderItem,
  speed = 32,
  reverse = false,
  className = '',
}) {
  const Track = () => (
    <div className="flex shrink-0 items-center gap-6 px-3">
      {items.map((item, i) => (
        <div key={i}>{renderItem ? renderItem(item, i) : item}</div>
      ))}
    </div>
  )

  return (
    <div className={`marquee-mask group relative flex overflow-hidden ${className}`}>
      <div
        className="flex animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        <Track />
        <Track />
      </div>
    </div>
  )
}
