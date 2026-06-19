import { useEffect, useRef, useState } from 'react'

const CHARS = '!<>-_\\/[]{}—=+*^?#________'

/**
 * Decodes its text with a "hacker" scramble effect the first time it scrolls
 * into view. Length is preserved so layout doesn't jump.
 */
export default function ScrambleText({
  text,
  as: Tag = 'span',
  className = '',
  duration = 900,
}) {
  const [display, setDisplay] = useState(text)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const run = () => {
      const length = text.length
      const totalFrames = Math.max(1, Math.round(duration / 16))
      let frame = 0
      const id = setInterval(() => {
        frame++
        const revealed = Math.floor((frame / totalFrames) * length)
        let out = ''
        for (let i = 0; i < length; i++) {
          if (text[i] === ' ') out += ' '
          else if (i < revealed) out += text[i]
          else out += CHARS[Math.floor(Math.random() * CHARS.length)]
        }
        setDisplay(out)
        if (frame >= totalFrames) {
          clearInterval(id)
          setDisplay(text)
        }
      }, 16)
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true
            run()
          }
        })
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [text, duration])

  return (
    <Tag ref={ref} className={className}>
      {display}
    </Tag>
  )
}
