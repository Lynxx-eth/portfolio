import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently in view. Uses IntersectionObserver
 * so it's cheap and doesn't fire on every scroll frame.
 *
 * @param {string[]} ids - section element ids to watch
 * @param {object} options - IntersectionObserver options
 */
export function useScrollSpy(ids, options = { rootMargin: '-45% 0px -50% 0px' }) {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveId(entry.target.id)
      })
    }, options)

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(',')])

  return activeId
}
