import { motion } from 'framer-motion'

const variants = {
    fadeUp: {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
    },
    fadeLeft: {
        hidden: { opacity: 0, x: -60 },
        visible: { opacity: 1, x: 0 },
    },
    fadeRight: {
        hidden: { opacity: 0, x: 60 },
        visible: { opacity: 1, x: 0 },
    },
    scaleIn: {
        hidden: { opacity: 0, scale: 0.85 },
        visible: { opacity: 1, scale: 1 },
    },
    fadeIn: {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    },
}

/**
 * Wraps children in a Framer Motion div that animates once entering viewport.
 *
 * @param {'fadeUp'|'fadeLeft'|'fadeRight'|'scaleIn'|'fadeIn'} variant
 * @param {number}  delay     - Stagger delay in seconds
 * @param {number}  duration  - Transition duration in seconds
 * @param {string}  className - Optional extra class
 */
export default function AnimatedSection({
    children,
    variant = 'fadeUp',
    delay = 0,
    duration = 0.7,
    className = '',
    style = {},
}) {
    return (
        <motion.div
            className={className}
            style={style}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={variants[variant]}
            transition={{
                duration,
                delay,
                ease: [0.25, 0.46, 0.45, 0.94],
            }}
        >
            {children}
        </motion.div>
    )
}
