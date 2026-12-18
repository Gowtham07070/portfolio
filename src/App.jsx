import Header from './components/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import Contact from './sections/Contact'

export default function App() {
  return <>
    <Header />
    <main>
      <Hero />
      <Projects />
      <About />
      <Experience />
      <Skills />
    </main>
    <Contact />
  </>
}
