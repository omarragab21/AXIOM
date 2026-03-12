import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import Button from '../components/Button'
import ParallaxLayer from '../components/ParallaxLayer'
import styles from './FinalCTA.module.css'

export default function FinalCTA() {
    return (
        <section className={`section ${styles.cta}`} id="cta" aria-label="Call to action">

            {/* Parallax decorative rings */}
            <ParallaxLayer speed={0.25} className={styles.ringsWrap}>
                <motion.div
                    className={`${styles.ring} ${styles.ring1}`}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, type: 'spring', stiffness: 80, damping: 20 }}
                />
                <motion.div
                    className={`${styles.ring} ${styles.ring2}`}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.15, type: 'spring', stiffness: 80, damping: 20 }}
                />
                <motion.div
                    className={`${styles.ring} ${styles.ring3}`}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3, type: 'spring', stiffness: 80, damping: 20 }}
                />
            </ParallaxLayer>

            {/* Background mesh gradient */}
            <div className={styles.mesh} aria-hidden="true" />

            <div className="container">
                <div className={styles.content}>
                    <AnimatedSection variant="fadeUp" delay={0}>
                        <span className="label">Ready to begin?</span>
                    </AnimatedSection>

                    <AnimatedSection variant="fadeUp" delay={0.1}>
                        <h2 className={`display-lg ${styles.title}`}>
                            Let's create something
                            <br />
                            <span className="gradient-text">truly extraordinary</span>
                        </h2>
                    </AnimatedSection>

                    <AnimatedSection variant="fadeUp" delay={0.2}>
                        <p className={`body-lg ${styles.sub}`}>
                            We take on a limited number of projects each year to ensure every client
                            receives the attention they deserve. Let's talk about yours.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection variant="scaleIn" delay={0.3}>
                        <div className={styles.actions}>
                            <Button id="final-cta-primary" href="mailto:hello@axiomstudio.co">
                                Start a conversation
                            </Button>
                            <p className={styles.note}>No commitment. Just a conversation.</p>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    )
}
