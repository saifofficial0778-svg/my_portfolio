import { Award, Code2, GitMerge, GraduationCap } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { education, achievements } from '../data/resume'
import Section from './ui/Section'
import Paper from './ui/Paper'
import Mark from './Mark'

const icons = [Award, Code2, GitMerge]

export default function Education() {
  const reduce = useReducedMotion()
  return (
    <Section id="education">
      <div className="chapter-layout">
        <div>
          <p className="chapter-mark">
            <Mark /> Education
          </p>
          <h2 className="title">
            Learning &amp; <br />
            achievements
          </h2>
          <div className="study">
            <motion.span
              className="study-line"
              aria-hidden="true"
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
            />
            {education.map((item) => (
              <article key={item.degree}>
                <GraduationCap aria-hidden="true" />
                <div>
                  <span className="mono">{item.date}</span>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <Paper className="milestones" angle={2}>
          <h3>
            Milestones
            <svg aria-hidden="true" viewBox="0 0 160 17" fill="none">
              <path
                d="M3 12Q61 -1 155 6Q65 6 31 15"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h3>
          <div className="paper-stamp" aria-hidden="true">
            <Mark />
          </div>
          <ul>
            {achievements.map((text, i) => {
              const Icon = icons[i] || Award
              return (
                <li key={text}>
                  <Icon aria-hidden="true" />
                  <p>{text}</p>
                </li>
              )
            })}
          </ul>
        </Paper>
      </div>
    </Section>
  )
}
