import { useEffect, useRef, useState } from 'react'

// Site ka asli front page, chhota karke card me dikhata hai.
// Iframe tabhi load hota hai jab card screen ke paas aata hai (page tez rehta hai).
const W = 1280, H = 800

export default function SitePreview({ url, title, image }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0.4)
  const [show, setShow] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W))
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect() } }, { rootMargin: '500px' })
    ro.observe(el); io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])

  return (
    <div className="pv" ref={box}>
      {image ? (
        <img src={image} alt="" loading="lazy" />
      ) : (
        <>
          <div className="pv-mock"><b>{title}</b><u /><u /><u /></div>
          {show && (
            <iframe
              className={ready ? 'on' : ''}
              src={url}
              title={`${title} front page preview`}
              loading="lazy"
              tabIndex={-1}
              sandbox="allow-scripts allow-same-origin"
              referrerPolicy="no-referrer"
              onLoad={() => setReady(true)}
              style={{ width: W, height: H, transform: `scale(${scale})` }}
            />
          )}
        </>
      )}
    </div>
  )
}
