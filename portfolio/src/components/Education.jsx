import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, Award } from 'lucide-react'
import Section from './ui/Section'
import { education, achievements } from '../data/resume'
import { getFadeUpVariants, getStaggerContainer } from '../lib/motion'

export default function Education() {
  const shouldReduceMotion = useReducedMotion()
  const fadeUp = getFadeUpVariants(shouldReduceMotion)
  const stagger = getStaggerContainer(shouldReduceMotion)

  return (
    <Section id="education" className="border-t">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="max-w-content mb-12">
          <p className="eyebrow mb-3">Education</p>
          <h2 className="section-label">Education & achievements</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <motion.div variants={fadeUp} className="surface-card p-6 md:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <GraduationCap size={18} aria-hidden="true" style={{ color: 'var(--color-violet-soft)' }} />
              <h3 className="font-display text-base font-semibold" style={{ color: 'var(--color-ink)' }}>
                Education
              </h3>
            </div>
            <ul className="space-y-5">
              {education.map((item) => (
                <li key={item.degree}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium" style={{ color: 'var(--color-ink)' }}>
                      {item.degree}
                    </p>
                    <span className="text-xs font-medium text-muted">{item.date}</span>
                  </div>
                  <p className="text-sm text-muted mt-1">{item.institution}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="surface-card p-6 md:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <Award size={18} aria-hidden="true" style={{ color: 'var(--color-violet-soft)' }} />
              <h3 className="font-display text-base font-semibold" style={{ color: 'var(--color-ink)' }}>
                Certifications & achievements
              </h3>
            </div>
            <ul className="space-y-3">
              {achievements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: 'linear-gradient(135deg, var(--color-violet), var(--color-cyan-soft))' }}
                  />
                  <p className="text-sm md:text-base text-muted">{item}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  )
}
