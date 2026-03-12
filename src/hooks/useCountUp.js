import { useEffect, useRef, useState } from 'react'

/**
 * Animates a number from 0 to `end` when the returned ref enters the viewport.
 * @param {number} end   - Target value
 * @param {number} duration - Animation duration in ms
 */
export function useCountUp(end, duration = 1800) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const hasStarted = useRef(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasStarted.current) {
                    hasStarted.current = true
                    const startTime = performance.now()

                    const step = (now) => {
                        const elapsed = now - startTime
                        const progress = Math.min(elapsed / duration, 1)
                        // Ease out cubic
                        const eased = 1 - Math.pow(1 - progress, 3)
                        setCount(Math.floor(eased * end))
                        if (progress < 1) requestAnimationFrame(step)
                    }

                    requestAnimationFrame(step)
                }
            },
            { threshold: 0.5 }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [end, duration])

    return { count, ref }
}
