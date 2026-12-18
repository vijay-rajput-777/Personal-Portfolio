import './About.css'
import Reveal from './Reveal'
import { about } from '../data/content'
import { SiHtml5, SiCss, SiJavascript, SiReact, SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiTailwindcss, SiGithub } from 'react-icons/si'
import { FiMonitor, FiServer, FiDatabase, FiSmartphone } from 'react-icons/fi'

// Asli brand colors. Express aur GitHub dark card par dikhne ke liye light rakhe hain.
const skills = [
  { name: 'HTML', Icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS', Icon: SiCss, color: '#1572B6' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React', Icon: SiReact, color: '#61DAFB' },
  { name: 'Tailwind', Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'Express.js', Icon: SiExpress, color: '#f8f9fa' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4F8FCB' },
  { name: 'GitHub', Icon: SiGithub, color: '#f8f9fa' },
]

const highlights = [
  { title: 'Frontend Development', text: 'React interfaces with smooth, clean interactions.', Icon: FiMonitor },
  { title: 'Backend APIs', text: 'REST APIs built with Node.js and Express.js.', Icon: FiServer },
  { title: 'Database Integration', text: 'MongoDB and PostgreSQL connected to real apps.', Icon: FiDatabase },
  { title: 'Responsive UI', text: 'Layouts that feel right on every screen size.', Icon: FiSmartphone },
]

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="ab-grid">
          <div className="ab-text">
            <Reveal as="h2" id="about-title" className="h2 ab-title">{about.title}</Reveal>
            <Reveal as="h3" className="ab-lead" delay={80}>{about.lead}</Reveal>
            {about.paragraphs.map((t, i) => (
              <Reveal as="p" key={i} delay={140 + i * 80}>{t}</Reveal>
            ))}
          </div>

          <Reveal className="skills" delay={120}>
            <div className="sk-bar" aria-hidden="true"><i /><i /><i /><span>Tech stack</span></div>
            <ul className="sk-grid">
              {skills.map(({ name, Icon, color }, i) => (
                <Reveal as="li" className="tile" key={name} delay={200 + i * 50} style={{ '--i': i }}>
                  <Icon aria-hidden="true" style={{ color }} />
                  <span>{name}</span>
                </Reveal>
              ))}
            </ul>
          </Reveal>
        </div>

        <ul className="hl">
          {highlights.map(({ title, text, Icon }, i) => (
            <Reveal as="li" key={title} delay={i * 80}>
              <span className="hl-ic"><Icon aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
