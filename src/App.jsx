import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Avatar from './components/Avatar'
import Marquee from './components/Marquee'
import About from './components/About'
import Work from './components/Work'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <Hero />
      <Avatar />
      <Marquee />
      <main id="main">
        <About />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
