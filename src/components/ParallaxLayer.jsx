import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Wraps children in a parallax container.
 * The layer translates vertically at a rate governed by `speed`.
 *
 * speed > 0 → moves slower than scroll (background feel)
 * speed < 0 → moves faster than scroll (foreground feel)
 *
 * @param {number}  speed     - Multiplier for parallax intensity (e.g., 0.3)
 * @param {string}  className - Optional CSS class
 */
export default function ParallaxLayer({ children, speed = 0.3, className = '', style = {} }) {
    const ref = useRef(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    })

    // Convert scroll progress [0,1] to a pixel translation range
    const range = speed * 200
    const y = useTransform(scrollYProgress, [0, 1], [-range, range])

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{ y, ...style }}
        >
            {children}
        </motion.div>
    )
}
