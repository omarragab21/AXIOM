import AnimatedSection from '../components/AnimatedSection'
import ParallaxLayer from '../components/ParallaxLayer'
import Button from '../components/Button'
import styles from './Showcase.module.css'

export default function Showcase() {
    return (
        <section className={`section ${styles.showcase}`} id="showcase" aria-label="Product showcase">

            {/* Parallax background layers at different speeds */}
            <ParallaxLayer speed={0.2} className={styles.bgCircle1} />
            <ParallaxLayer speed={0.5} className={styles.bgCircle2} />
            <ParallaxLayer speed={0.1} className={styles.bgGrid} />

            <div className={`container ${styles.inner}`}>
                {/* ── Text column ── */}
                <div className={styles.textCol}>
                    <AnimatedSection variant="fadeLeft" delay={0}>
                        <span className="label">Product preview</span>
                    </AnimatedSection>
                    <AnimatedSection variant="fadeLeft" delay={0.1}>
                        <h2 className={`display-lg ${styles.title}`}>
                            Where ideas become <span className="gradient-text">living systems</span>
                        </h2>
                    </AnimatedSection>
                    <AnimatedSection variant="fadeLeft" delay={0.2}>
                        <p className="body-lg">
                            Our interface platform transforms raw vision into deployable digital products.
                            Every layer is intentional — from information hierarchy to micro-interaction cadence.
                        </p>
                    </AnimatedSection>
                    <AnimatedSection variant="fadeLeft" delay={0.3}>
                        <ul className={styles.bullets}>
                            {[
                                'Component-driven architecture',
                                'Adaptive motion language',
                                'Accessibility-first development',
                                'Real-time collaboration tooling',
                            ].map((pt) => (
                                <li key={pt} className={styles.bullet}>
                                    <span className={styles.bulletDot} />
                                    {pt}
                                </li>
                            ))}
                        </ul>
                    </AnimatedSection>
                    <AnimatedSection variant="fadeLeft" delay={0.4}>
                        <Button id="showcase-cta" href="#cta">Start a project</Button>
                    </AnimatedSection>
                </div>

                {/* ── Mockup column ── */}
                <AnimatedSection variant="scaleIn" delay={0.15} className={styles.mockupCol}>
                    <div className={styles.mockup}>
                        {/* Browser chrome */}
                        <div className={styles.chrome}>
                            <div className={styles.chromeButtons}>
                                <span /><span /><span />
                            </div>
                            <div className={styles.chromeBar} />
                        </div>
                        {/* Screen content */}
                        <div className={styles.screen}>
                            <div className={styles.screenSidebar}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className={`${styles.sidebarItem} ${i === 2 ? styles.active : ''}`} />
                                ))}
                            </div>
                            <div className={styles.screenBody}>
                                <div className={styles.screenHeader} />
                                <div className={styles.screenGrid}>
                                    {[1, 2, 3, 4].map(i => <div key={i} className={styles.screenCard} />)}
                                </div>
                                <div className={styles.screenChart}>
                                    {[60, 80, 45, 90, 70, 85, 55].map((h, i) => (
                                        <div key={i} className={styles.chartBar} style={{ height: `${h}%` }} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Floating stat card */}
                    <div className={styles.statCard}>
                        <p className={styles.statNumber}>+218%</p>
                        <p className={styles.statLabel}>User retention</p>
                        <div className={styles.statSparkline}>
                            {[30, 45, 35, 60, 50, 75, 65, 90].map((h, i) => (
                                <div key={i} className={styles.sparkBar} style={{ height: `${h}%` }} />
                            ))}
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
