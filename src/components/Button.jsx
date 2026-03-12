import { motion } from 'framer-motion'
import styles from './Button.module.css'

/**
 * Premium CTA button with Framer Motion hover/tap micro-interactions.
 *
 * @param {'primary'|'outline'} variant
 * @param {string} href - Optional anchor href (renders <a> instead of <button>)
 */
export default function Button({ children, variant = 'primary', href, onClick, id }) {
    const Tag = href ? motion.a : motion.button

    return (
        <Tag
            id={id}
            href={href}
            onClick={onClick}
            className={`${styles.btn} ${styles[variant]}`}
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(167,139,250,0.35)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
            <span className={styles.label}>{children}</span>
            {variant === 'primary' && <span className={styles.shine} aria-hidden="true" />}
        </Tag>
    )
}
