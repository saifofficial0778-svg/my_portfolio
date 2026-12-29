import { Github } from 'lucide-react'
import { experience, profile } from '../data/resume'
import Section from './ui/Section'
import Paper from './ui/Paper'
import Mark from './Mark'
import avatar from '../assets/saif.webp'

function InternshipPass({ job }) {
  const [role, project] = job.role.split(' — ')
  return (
    <Paper className="intern-pass" angle={-4}>
      <div className="pass-strip">
        <Mark />
        <span>{project}</span>
        <span className="pass-slot" />
      </div>
      <div className="pass-body">
        <img loading="lazy" src={avatar} width="1353" height="1162" alt="" />
        <div>
          <strong>{profile.name}</strong>
          <p>{role}</p>
          <span>{job.date}</span>
        </div>
      </div>
      <div className="pass-base">
        <span>SRMS CET</span>
        <span aria-hidden="true" />
      </div>
    </Paper>
  )
}

export default function Experience() {
  return (
    <Section id="experience">
      <div className="chapter-layout">
        <div>
          <p className="chapter-mark">
            <Mark /> Experience
          </p>
          <h2 className="title">
            Where I’ve <br />
            worked
          </h2>
          <InternshipPass job={experience[0]} />
        </div>
        <div>
          {experience.map((job) => (
            <article key={job.role} className="job">
              <span className="mono">{job.date}</span>
              <h3>{job.role}</h3>
              <p className="summary">{job.subtitle}</p>
              <div className="tags">
                {job.stack.split(', ').map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <ul className="highlights">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {job.githubUrl && (
                <a href={job.githubUrl} className="text-link" target="_blank" rel="noreferrer">
                  <Github /> View on GitHub
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
