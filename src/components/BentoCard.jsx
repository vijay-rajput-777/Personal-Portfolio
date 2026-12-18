import Reveal from './Reveal'

// Mouse ke saath 3D tilt hone wala card.
export default function BentoCard({ className = '', children }) {
  const move = (e) => {
    const c = e.currentTarget, r = c.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    c.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
  }
  const leave = (e) => { e.currentTarget.style.transform = '' }
  return (
    <Reveal as="article" className={`b ${className}`} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </Reveal>
  )
}
