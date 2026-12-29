import { Github, Linkedin } from 'lucide-react'
import LeetCodeIcon from './icons/LeetCodeIcon'
import { profile } from '../data/resume'

export default function Socials() {
  return (
    <div className="socials">
      {[
        [Github, 'GitHub'],
        [Linkedin, 'LinkedIn'],
        [LeetCodeIcon, 'LeetCode'],
      ].map(([Icon, label]) => (
        <a
          key={label}
          href={profile.links[label.toLowerCase()]}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
        >
          <Icon size={20} strokeWidth={1.9} />
        </a>
      ))}
    </div>
  )
}
