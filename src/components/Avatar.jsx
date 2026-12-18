import { useEffect, useRef } from 'react'
import './Avatar.css'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// Hero me badi photo + gol. Scroll karne par dono smoothly navbar ke neeche
// right side me 200x200 ke gol me aa jaate hain aur poore page par bane rehte hain.
// Hero par wapas aane par sab pehle jaisa ho jata hai.
export default function Avatar() {
  const orb = useRef(null)
  const fig = useRef(null)
  const img = useRef(null)

  useEffect(() => {
    let rest = null
    let raf = 0

    const update = () => {
      if (!rest) return
      const small = innerWidth <= 860
      const p = ease(clamp(scrollY / (innerHeight * (small ? 0.35 : 0.55)), 0, 1))
      const size = small ? 110 : 200            // dock ka size (px)
      const dx = document.documentElement.clientWidth - size - (small ? 12 : 24)
      const dy = small ? 84 : 92                // navbar ke neeche
      const follow = small ? scrollY : 0        // mobile par photo pehle page ke saath upar jaati hai
      const o = orb.current, f = fig.current, i = img.current

      o.style.left = lerp(rest.o.x, dx, p) + 'px'
      o.style.top = lerp(rest.o.y - follow, dy, p) + 'px'
      o.style.width = o.style.height = lerp(rest.o.s, size, p) + 'px'
      o.style.boxShadow = `0 0 0 ${3 * p}px #f8f9fa, 0 10px 28px rgba(0,18,25,${0.28 * p})`

      f.style.left = lerp(rest.f.x, dx, p) + 'px'
      f.style.top = lerp(rest.f.y - follow, dy, p) + 'px'
      f.style.width = lerp(rest.f.w, size, p) + 'px'
      f.style.height = lerp(rest.f.h, size, p) + 'px'
      f.style.borderRadius = 50 * clamp(p * 3, 0, 1) + '%'   // jaldi gol, taaki photo gol se bahar na dikhe
      f.style.pointerEvents = p > 0.95 ? 'auto' : 'none'

      i.style.width = lerp(rest.f.w, size * 2.2, p) + 'px'
      i.style.left = lerp(0, -size * 0.6, p) + 'px'
      i.style.top = lerp(0, size * 0.04, p) + 'px'
    }

    const measure = () => {
      const o = document.getElementById('orb-slot')
      const f = document.getElementById('fig-slot')
      if (!o || !f) return
      const a = o.getBoundingClientRect()
      const b = f.getBoundingClientRect()
      rest = {
        o: { x: a.left + scrollX + 5, y: a.top + scrollY + 5, s: a.width - 10 },   // 10px chhota gol
        f: { x: b.left + scrollX, y: b.top + scrollY, w: b.width, h: b.height },
      }
      update()
    }

    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }

    measure()
    document.fonts?.ready.then(measure)
    const ro = new ResizeObserver(measure)
    ro.observe(document.getElementById('top'))
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', measure)
    }
  }, [])

  return (
    <>
      <div className="av-orb" ref={orb} aria-hidden="true" />
      <button className="av-fig" ref={fig} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        <img ref={img} src="/vijay.webp" alt="Vijay Kumar, Full Stack Developer, in a black shirt" width="900" height="900" />
      </button>
    </>
  )
}
