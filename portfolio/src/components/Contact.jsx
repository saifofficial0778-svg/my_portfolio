import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react'
import Section from './ui/Section'
import Button from './ui/Button'
import Mark from './Mark'
import Socials from './Socials'
import { profile } from '../data/resume'

export default function Contact() {
  const [sent, setSent] = useState(false)
  function compose(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent('Portfolio contact from ' + data.get('name'))
    const message = encodeURIComponent(
      data.get('message') + '\n\n— ' + data.get('name') + ' (' + data.get('email') + ')',
    )
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + message
    setSent(true)
  }
  return (
    <Section id="contact">
      <div className="chapter-layout">
        <div>
          <p className="chapter-mark">
            <Mark /> Contact
          </p>
          <h2 className="title">
            Let’s talk<span>.</span>
          </h2>
          <p className="story">
            I’m looking for backend and GenAI roles, remote across India or on-site in Delhi NCR.
          </p>
          <a className="text-link" href={'mailto:' + profile.email}>
            <Mail />
            {profile.email}
          </a>
          <Socials />
        </div>
        <form className="letter" onSubmit={compose}>
          <label>
            Your name
            <input autoComplete="name" name="name" required placeholder="Name" />
          </label>
          <label>
            Email address
            <input
              type="email"
              autoComplete="email"
              name="email"
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              required
              name="message"
              rows={3}
              placeholder="Tell me about your project or role…"
            />
          </label>
          <div>
            <Button className="action" type="submit">
              Open email app <ArrowUpRight />
            </Button>
            <small role="status">
              {sent ? (
                <>
                  <CheckCircle2 size={17} /> Finish sending in your email app.
                </>
              ) : (
                'You can review the draft before sending.'
              )}
            </small>
          </div>
        </form>
      </div>
    </Section>
  )
}
