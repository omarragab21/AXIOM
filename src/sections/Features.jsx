import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { features } from '../data/content'
import styles from './Features.module.css'

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
    },
}

export default function Features() {
    return (
        <section className={`section ${styles.features}`} id="features" aria-label="Features">
            <div className="container">
                {/* Header */}
                <AnimatedSection variant="fadeUp" className={styles.header}>
                    <span className="label">What we do</span>
                    <h2 className={`display-lg ${styles.title}`}>
                        Built for the <span className="gradient-text">exceptional</span>
                    </h2>
                    <p className={`body-lg ${styles.sub}`}>
                        Four integrated disciplines. One seamless studio experience.
                    </p>
                </AnimatedSection>

                {/* Cards grid */}
                <motion.div
                    className={styles.grid}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    variants={containerVariants}
                >
                    {features.map((feat) => (
                        <motion.div
                            key={feat.id}
                            className={styles.card}
                            variants={cardVariants}
                            whileHover={{
                                y: -6,
                                borderColor: 'rgba(167,139,250,0.35)',
                                boxShadow: '0 12px 50px rgba(167,139,250,0.12)',
                                transition: { duration: 0.3 },
                            }}
                        >
                            <div className={styles.iconWrap}>
                                <span className={styles.icon}>{feat.icon}</span>
                            </div>
                            <h3 className={`title-sm ${styles.cardTitle}`}>{feat.title}</h3>
                            <p className={`body-lg ${styles.cardBody}`}>{feat.description}</p>
                            <div className={styles.cardAccent} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Background decoration */}
            <div className={styles.bgDeco} aria-hidden="true" />
        </section>
    )
}
