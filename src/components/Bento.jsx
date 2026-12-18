import './Bento.css'
import Reveal from './Reveal'
import BentoCard from './BentoCard'

const snippet = `app.post("/api/orders", auth, async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
});`

export default function Bento() {
  return (
    <section id="what">
      <div className="wrap">
        <Reveal as="h2" className="h2">Any layer.<br />Or all of them.</Reveal>
        <div className="bento">
          <BentoCard className="paper s2 r2">
            <h3>Frontend only</h3>
            <p>You already have an API or a design. I turn it into a fast, accessible interface that search engines can read.</p>
            <div className="bars" aria-hidden="true"><i /><i /><i /><i /></div>
            <div className="tags"><span>React</span><span>Next.js</span><span>Tailwind</span><span>Figma to code</span></div>
          </BentoCard>

          <BentoCard className="ink s2">
            <h3>Backend only</h3>
            <p>Secure APIs, clean database design and logins you can trust.</p>
            <pre>{snippet}</pre>
          </BentoCard>

          <BentoCard className="teal s2">
            <h3>Full stack</h3>
            <p>Idea to live URL with one developer. No hand-offs, no waiting.</p>
            <div className="tags"><span>MVPs</span><span>SaaS</span><span>Dashboards</span></div>
          </BentoCard>

          <BentoCard className="paper">
            <div className="big-q">SEO<br />ready</div>
            <p>Semantic HTML, fast loading, clean metadata.</p>
          </BentoCard>

          <BentoCard className="ink">
            <div className="big-q">1 dev<br />0 gaps</div>
            <p>One person owns the whole build.</p>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
