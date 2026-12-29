import Resume from './Resume'
import { MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/resume'
import Section from './ui/Section'
import Socials from './Socials'
import Mark from './Mark'
import photo from '../assets/profile.jpeg'

export default function About() {
  const reduce = useReducedMotion()
  return (
    <Section id="about">
      <div className="chapter-layout">
        <motion.figure
          className="print"
          initial={reduce ? false : { rotate: -10, opacity: 0, y: 50 }}
          whileInView={{ rotate: -4, opacity: 1, y: 0 }}
          whileHover={reduce ? {} : { rotate: 1 }}
          viewport={{ once: true, amount: 0.17 }}
          transition={{ duration: 0.65, ease: [0.18, 0.89, 0.32, 1] }}
        >
          <img loading="lazy" src={photo} alt="Mohd Saif" width="720" height="960" />
          <figcaption>
            Mohd Saif <Mark />
          </figcaption>
        </motion.figure>
        <div>
          <p className="chapter-mark">
            <Mark /> About me
          </p>
          <h2 className="title">Hi, I’m Saif.</h2>
          <div className="location">
            <MapPin size={16} />
            {profile.location}
          </div>
          <p className="story">
            I like working on the parts of an app you only notice when they break. What happens if two
            requests land at once? What if a payment stops halfway through?
          </p>
          <p className="story">
            Those questions led me to build a Redis rate limiter and a school fee system with MySQL
            transactions. I also built a search tool for my own Hinglish study notes so I could find
            answers without scrolling through old chats.
          </p>
          <p className="story">
            I’m studying for my MCA at SRMS College, Bareilly. I expect to graduate in 2027.
          </p>
          <div className="about-links">
            <Socials />
            <Resume>View résumé</Resume>
          </div>
        </div>
      </div>
    </Section>
  )
}
