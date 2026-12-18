import { ArrowDown } from 'lucide-react'
import Socials from '../components/Socials'
import Orbit from '../components/Orbit'

export default function Hero() {
  return <section className="hero">
    <div className="relative py-14 md:py-[6vw]">
      <p className="label flex items-center gap-3"><span className="size-2 rounded-full bg-sand"/> Bengaluru, India</p>
      <h1 className="my-8"><span>Full Stack</span> <span>&amp; <em>DevOps</em></span></h1>
      <p className="copy max-w-[36ch] text-lg md:max-w-[46ch] md:text-xl">I’m N Gowtham, a software engineer building web applications and the cloud infrastructure they run on.</p>
      <Orbit/>
    </div>
    <div className="flex items-center justify-between pb-7">
      <Socials/>
      <a href="#projects" aria-label="Scroll to projects" className="label flex items-center gap-4"><span className="hidden sm:inline">Scroll to explore</span><ArrowDown className="size-10 rounded-full border border-white/30 p-2"/></a>
    </div>
  </section>
}

