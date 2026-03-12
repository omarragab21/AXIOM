import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { useCountUp } from '../hooks/useCountUp'
import { stats } from '../data/content'
import styles from './Stats.module.css'

function StatItem({ value, suffix, label, delay }) {
    const { count, ref } = useCountUp(value, 1800)

    return (
        <motion.div
            ref={ref}
            className={styles.stat}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
            <p className={styles.value}>
                {count}
                <span className={styles.suffix}>{suffix}</span>
            </p>
            <p className={styles.label}>{label}</p>
        </motion.div>
    )
}

export default function Stats() {
    return (
        <section className={`section ${styles.stats}`} id="stats" aria-label="Impact statistics">

            {/* Separator line top */}
            <motion.div
                className={styles.separatorTop}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            />

            <div className="container">
                <AnimatedSection variant="fadeUp" className={styles.header}>
                    <span className="label">By the numbers</span>
                    <h2 className={`display-lg ${styles.title}`}>
                        Impact that <span className="gradient-text">speaks clearly</span>
                    </h2>
                </AnimatedSection>

                <div className={styles.grid}>
                    {stats.map((stat, i) => (
                        <StatItem
                            key={stat.label}
                            value={stat.value}
                            suffix={stat.suffix}
                            label={stat.label}
                            delay={i * 0.1}
                        />
                    ))}
                </div>
            </div>

            {/* Separator line bottom */}
            <motion.div
                className={styles.separatorBottom}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            />

            {/* Background glow */}
            <div className={styles.glow} aria-hidden="true" />
        </section>
    )
}
