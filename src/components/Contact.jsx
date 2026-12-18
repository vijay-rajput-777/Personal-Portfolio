import { useState } from 'react'
import './Contact.css'
import Reveal from './Reveal'
import { socialIcons } from './Socials'
import { socials, email } from '../data/content'

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [f, setF] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const valid = f.name.trim() && /\S+@\S+\.\S+/.test(f.email) && f.message.trim().length > 4
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!valid || status === 'sending') return
    setStatus('sending')
    try {
      // Netlify Forms: index.html me hidden form hai, deploy par apne aap kaam karta hai
      const body = new URLSearchParams({ 'form-name': 'contact', 'bot-field': '', ...f })
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
      if (!r.ok) throw new Error('failed')
      setStatus('sent'); setF(empty)
    } catch { setStatus('error') }
  }

  const mailto = `mailto:${email}?subject=${encodeURIComponent(f.subject || 'Project inquiry')}&body=${encodeURIComponent(f.message)}`

  return (
    <section className="ct" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal as="h2" id="contact-title" className="h2 ct-title">Let’s build something <em>together</em></Reveal>
        <Reveal as="p" className="ct-sub" delay={80}>Have a project in mind or just want to say hi? I’d love to hear from you.</Reveal>

        <div className="ct-grid">
          <ul className="ct-cards">
            {socials.map(({ id, label, value, href }, i) => {
              const Icon = socialIcons[id]
              return (
                <Reveal as="li" key={id} delay={120 + i * 90}>
                  <a className="ct-card" href={href} {...(id !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className="ct-ic"><Icon aria-hidden="true" /></span>
                    <span><small>{label}</small><strong>{value}</strong></span>
                  </a>
                </Reveal>
              )
            })}
          </ul>

          <Reveal as="form" className="ct-form" onSubmit={submit} delay={200} noValidate>
            <div className="row">
              <label>Name<input value={f.name} onChange={on('name')} placeholder="Your name" autoComplete="name" required /></label>
              <label>Email<input type="email" value={f.email} onChange={on('email')} placeholder="you@example.com" autoComplete="email" required /></label>
            </div>
            <label>Subject<input value={f.subject} onChange={on('subject')} placeholder="Project inquiry" /></label>
            <label>Message<textarea rows="5" value={f.message} onChange={on('message')} placeholder="Tell me about your project..." required /></label>
            <button type="submit" disabled={!valid || status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send Message'}</button>
            <p className="ct-msg" role="status" aria-live="polite">
              {status === 'sent' && 'Thanks! Your message has been sent. I will reply soon.'}
              {status === 'error' && <>Could not send right now. <a href={mailto}>Email me directly</a> instead.</>}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
