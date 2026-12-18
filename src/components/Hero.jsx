import { useEffect, useRef } from 'react'
import './Hero.css'
import Socials from './Socials'
import { heroStatus } from '../data/content'

const Arrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

export default function Hero() {
  const copy = useRef(null)
  const name = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(scrollY, innerHeight)
      // Naam scroll par jaldi fade hota hai, taaki chhote gol ke upar na aaye
      name.current.style.opacity = Math.max(0, 1 - y / (innerHeight * 0.3))
      // Mobile par text photo ke neeche hota hai, isliye wahan fade nahi
      if (innerWidth <= 860) { copy.current.style.transform = ''; copy.current.style.opacity = 1; return }
      copy.current.style.transform = `translateY(${-y * 0.3}px)`
      copy.current.style.opacity = Math.max(0, 1 - y / (innerHeight * 0.7))
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [])

  return (
    <header className="hero" id="top">
      <div className="copy" ref={copy}>
        <p className="status"><i aria-hidden="true" />{heroStatus}</p>
        <h2 className="t">
          <span className="w">I Build Digital Experiences</span>
          <span className="g">That Make an <mark>Impact.</mark></span>
        </h2>

        <p className="sub">I turn ideas into modern, responsive, and scalable web applications using clean code and thoughtful design.</p>

        <div className="cta">
          <a className="hb p" href="#contact">Hire me <Arrow /></a>
          <a className="hb o" href="#work">Explore my work <Arrow /></a>
        </div>

        <Socials className="hero-socials" />
      </div>

      {/* Sirf naap ke liye: asli photo aur gol Avatar component me hai */}
      <div className="stage" aria-hidden="true">
        <div className="slot orb-slot" id="orb-slot" />
        <div className="slot fig-slot" id="fig-slot" />
      </div>

      <h1 className="name" ref={name}>
        <span>Vijay</span><span>Kumar</span>
      </h1>
    </header>
  )
}
