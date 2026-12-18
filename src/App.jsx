import { useEffect, useState } from 'react'
import Header from './components/Header'
import Tour from './components/Tour'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import Contact from './sections/Contact'

export default function App() {
  const [playing, setPlaying] = useState(() =>
    !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  // Manual scrolling triggers each reveal once, even when scrolling stops.
  useEffect(() => {
    if (playing || !window.IntersectionObserver) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (!motion.matches) entry.target.classList.add('revealed')
      }
    })
    const items = document.querySelectorAll('.portfolio h2, .split, #projects article, #projects > details')
    items.forEach(item => {
      if (item.getBoundingClientRect().top >= innerHeight) observer.observe(item)
    })
    return () => observer.disconnect()
  }, [playing])

  return <>
    {playing && <Tour finish={setPlaying} />}
    <div inert={playing} className="portfolio">
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </div>
  </>
}


