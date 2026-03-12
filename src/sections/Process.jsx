import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { processSteps } from '../data/content'
import styles from './Process.module.css'

export default function Process() {
    return (
        <section className={`section ${styles.process}`} id="process" aria-label="Our process">
            <div className="container">
                {/* Header */}
                <AnimatedSection variant="fadeUp" className={styles.header}>
                    <span className="label">How we work</span>
                    <h2 className={`display-lg ${styles.title}`}>
                        A process built for <span className="gradient-text">precision</span>
                    </h2>
                </AnimatedSection>

                {/* Timeline */}
                <div className={styles.timeline}>
                    {/* Connecting vertical line */}
                    <div className={styles.line} aria-hidden="true">
                        <motion.div
                            className={styles.lineFill}
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                        />
                    </div>

                    {processSteps.map((step, i) => {
                        const isEven = i % 2 === 0
                        return (
                            <AnimatedSection
                                key={step.id}
                                variant={isEven ? 'fadeLeft' : 'fadeRight'}
                                delay={i * 0.12}
                                className={`${styles.step} ${isEven ? styles.stepLeft : styles.stepRight}`}
                            >
                                <div className={styles.stepCard}>
                                    <span className={styles.stepNumber}>{step.id}</span>
                                    <h3 className={`title-sm ${styles.stepTitle}`}>{step.title}</h3>
                                    <p className={`body-lg ${styles.stepBody}`}>{step.description}</p>
                                </div>
                                {/* Connector dot */}
                                <div className={styles.dot} />
                            </AnimatedSection>
                        )
                    })}
                </div>
            </div>

            {/* Background decoration */}
            <div className={styles.bgDeco} aria-hidden="true" />
        </section>
    )
}
