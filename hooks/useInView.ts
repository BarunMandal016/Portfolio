import { useEffect, useRef, useState } from "react"

/**
 * Reports whether an element has scrolled into view, using the native IntersectionObserver.
 * Once the element has been seen, `inView` stays `true`.
 *
 * @param threshold - How much of the element (0–1) must be visible to count as "in view".
 * @returns `ref` to attach to the element, and `inView` once it has been seen.
 */
export function useInView<T extends Element>(threshold = 0) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}
