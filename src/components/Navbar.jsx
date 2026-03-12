import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Button from './Button'
import styles from './Navbar.module.css'

const navLinks = [
    { label: 'Work', href: '#showcase' },
    { label: 'Process', href: '#process' },
    { label: 'Studio', href: '#features' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.nav
            className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
            <div className={`container ${styles.inner}`}>
                {/* Logo */}
                <a href="#hero" className={styles.logo} aria-label="AXIOM Home">
                    <span className={styles.logoMark}>◈</span>
                    <span className={styles.logoText}>AXIOM</span>
                </a>

                {/* Links */}
                <ul className={styles.links}>
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a href={link.href} className={styles.link}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <Button variant="outline" href="#cta" id="nav-cta-btn">
                    Get in touch
                </Button>
            </div>
        </motion.nav>
    )
}
