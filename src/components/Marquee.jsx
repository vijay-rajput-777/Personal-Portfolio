import { Fragment } from 'react'
import './Marquee.css'
import { marqueeItems } from '../data/content'

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="mq" aria-hidden="true">
      <div>
        {[...items, ...items].map((t, i) => (
          <Fragment key={i}>{t} <span>●</span> </Fragment>
        ))}
      </div>
    </div>
  )
}
