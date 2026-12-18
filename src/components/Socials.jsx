import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import './Socials.css'
import { socials } from '../data/content'

export const socialIcons = { email: FiMail, github: FiGithub, linkedin: FiLinkedin }

// Chhote gol icons (hero, footer me use hota hai)
export default function Socials({ className = '' }) {
  return (
    <ul className={`socials ${className}`}>
      {socials.map(({ id, label, href }) => {
        const Icon = socialIcons[id]
        const ext = id !== 'email'
        return (
          <li key={id}>
            <a href={href} aria-label={label} title={label} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <Icon aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
