import { ArrowUp } from 'lucide-react'
import Container from './ui/Container'
import { profile } from '../data/resume'
import Mark from './Mark'

export default function Footer() {
  return (
    <footer>
      <Container>
        <div>
          <Mark /> © {new Date().getFullYear()} {profile.name}
        </div>
        <a className="text-link" href="#home">
          Back to top <ArrowUp />
        </a>
      </Container>
    </footer>
  )
}
