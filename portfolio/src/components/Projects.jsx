import { motion, useReducedMotion } from 'framer-motion'
import Section from './ui/Section'
import ProjectCard from './ProjectCard'
import { projects, openSource } from '../data/resume'
import { getFadeUpVariants, getStaggerContainer } from '../lib/motion'

export default function Projects() {
  const shouldReduceMotion = useReducedMotion()
  const fadeUp = getFadeUpVariants(shouldReduceMotion)
  const stagger = getStaggerContainer(shouldReduceMotion, 0.08)

  return (
    <Section id="projects" className="border-t">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="max-w-content mb-12">
          <p className="eyebrow mb-3">Projects</p>
          <h2 className="section-label">Things I've built</h2>
        </motion.div>

        <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-14">
          <p className="eyebrow mb-3">Open Source</p>
          <h3 className="section-label">Contributions merged upstream</h3>
          <p className="mt-3 max-w-content text-sm md:text-[0.95rem] text-muted">
            {openSource.length} merged pull requests across{' '}
            {new Set(openSource.map((item) => item.repo)).size} repositories — reviewed and
            merged by the maintainers.
          </p>
          <ul className="mt-6 space-y-4">
            {openSource.map((item) => (
              <li key={item.url} className="surface-card p-5 md:p-6">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display text-base md:text-lg font-semibold hover:underline"
                  style={{ color: 'var(--color-ink)' }}
                >
                  {item.repo} · {item.pr}
                </a>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </Section>
  )
}
