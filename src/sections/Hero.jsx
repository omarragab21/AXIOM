import { motion } from 'framer-motion'
import Button from '../components/Button'
import ParallaxLayer from '../components/ParallaxLayer'
import styles from './Hero.module.css'

const wordVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
}

const headline = ['We craft', 'digital', 'experiences', 'that matter.']

export default function Hero() {
    return (
        <section className={styles.hero} id="hero" aria-label="Hero">
            {/* ── Decorative background blobs ── */}
            <ParallaxLayer speed={0.15} className={styles.blobWrap}>
                <div className={`${styles.blob} ${styles.blob1}`} />
                <div className={`${styles.blob} ${styles.blob2}`} />
                <div className={`${styles.blob} ${styles.blob3}`} />
            </ParallaxLayer>

            {/* ── Grid lines decoration ── */}
            <div className={styles.grid} aria-hidden="true" />

            <div className="container">
                <div className={styles.content}>
                    {/* Label */}
                    <motion.p
                        className="label"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Creative Digital Studio
                    </motion.p>

                    {/* Headline word-by-word */}
                    <h1 className={`${styles.headline} display-xl`}>
                        {headline.map((word, i) => (
                            <motion.span
                                key={word}
                                className={styles.word}
                                custom={i}
                                initial="hidden"
                                animate="visible"
                                variants={wordVariants}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    {/* Sub-copy */}
                    <motion.p
                        className={`body-lg ${styles.sub}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.55 }}
                    >
                        AXIOM is a studio at the intersection of design, technology, and human intuition.
                        We build products that leave impressions and drive results.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        className={styles.ctas}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                    >
                        <Button id="hero-primary-cta" href="#showcase">See our work</Button>
                        <Button id="hero-secondary-cta" variant="outline" href="#process">How we work</Button>
                    </motion.div>
                </div>

                {/* ── Hero visual card ── */}
                <ParallaxLayer speed={-0.2} className={styles.visualWrap}>
                    <motion.div
                        className={styles.visual}
                        initial={{ opacity: 0, scale: 0.88, y: 60 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        {/* Abstract visual composition */}
                        <div className={styles.visualInner}>
                            <div className={styles.ring} />
                            <div className={`${styles.ring} ${styles.ring2}`} />
                            <div className={styles.dot} />
                            <div className={styles.bar} />
                            <div className={`${styles.bar} ${styles.bar2}`} />
                            <div className={`${styles.bar} ${styles.bar3}`} />
                            <div className={styles.orb} />
                            <div className={`${styles.floatCard} ${styles.card1}`}>
                                <span className={styles.cardIcon}>◈</span>
                                <div>
                                    <p className={styles.cardTitle}>Design Systems</p>
                                    <p className={styles.cardSub}>12 active projects</p>
                                </div>
                            </div>
                            <div className={`${styles.floatCard} ${styles.card2}`}>
                                <span className={styles.cardSmall}>↑ 340%</span>
                                <p className={styles.cardLabel}>Engagement</p>
                            </div>
                        </div>
                    </motion.div>
                </ParallaxLayer>
            </div>

            {/* ── Scroll indicator ── */}
            <motion.div
                className={styles.scrollIndicator}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
            >
                <motion.div
                    className={styles.scrollDot}
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                />
                <p className={styles.scrollLabel}>Scroll</p>
            </motion.div>
        </section>
    )
}
