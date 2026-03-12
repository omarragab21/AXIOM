import { motion } from 'framer-motion'
import styles from './Footer.module.css'

const footerLinks = [
    { label: 'Work', href: '#showcase' },
    { label: 'Process', href: '#process' },
    { label: 'Studio', href: '#features' },
    { label: 'Contact', href: '#cta' },
]

const socialLinks = [
    { label: 'X', href: '#' },
    { label: 'Dribbble', href: '#' },
    { label: 'LinkedIn', href: '#' },
]

export default function Footer() {
    return (
        <footer className={styles.footer} aria-label="Site footer">
            {/* Top border line */}
            <motion.div
                className={styles.topLine}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            />

            <div className={`container ${styles.inner}`}>
                {/* Brand */}
                <div className={styles.brand}>
                    <a href="#hero" className={styles.logo}>
                        <span className={styles.logoMark}>◈</span>
                        <span className={styles.logoText}>AXIOM</span>
                    </a>
                    <p className={styles.tagline}>Digital studio. Human craft.</p>
                </div>

                {/* Nav links */}
                <nav aria-label="Footer navigation">
                    <ul className={styles.links}>
                        {footerLinks.map((link) => (
                            <li key={link.label}>
                                <a href={link.href} className={styles.link}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Socials */}
                <div className={styles.socials}>
                    {socialLinks.map((s) => (
                        <a key={s.label} href={s.href} className={styles.socialLink} aria-label={s.label}>
                            {s.label}
                        </a>
                    ))}
                </div>
            </div>

            <div className={`container ${styles.bottom}`}>
                <p className={styles.copy}>© {new Date().getFullYear()} AXIOM Studio. All rights reserved.</p>
                <p className={styles.copy}>Crafted with intention.</p>
            </div>
        </footer>
    )
}
