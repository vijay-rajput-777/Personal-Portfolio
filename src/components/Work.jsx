import { FiArrowUpRight } from 'react-icons/fi'
import './Work.css'
import Reveal from './Reveal'
import SitePreview from './SitePreview'
import { projects } from '../data/content'

export default function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal as="h2" id="work-title" className="h2">Work</Reveal>
        {projects.map((p, i) => {
          const host = p.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
          return (
            <article className="sp" key={p.title}>
              <div className="sp-info">
                <span className="sp-no">{String(i + 1).padStart(2, '0')} / {p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="sp-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <a className="live" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Live link: ${p.title}`}>
                  Live link <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>

              <a className="shot" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                <div className="shot-bar"><i /><i /><i /><span>{host}</span></div>
                <SitePreview url={p.url} title={p.title} image={p.image} />
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}
