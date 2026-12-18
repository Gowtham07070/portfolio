import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header id="home" className="relative flex items-center justify-between py-6 md:py-8">
    <a href="#home" className="text-2xl font-semibold tracking-[-.07em]">N Gowtham<span className="text-sand">.</span></a>
    <nav id="nav" className={open ? 'flex' : 'hidden'}>
      {['Home', 'Projects', 'About', 'Experience', 'Skills'].map(name =>
        <a key={name} onClick={() => setOpen(false)} href={'#' + name.toLowerCase()}>{name}</a>
      )}
    </nav>
    <a className="pill ml-auto md:ml-0" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={18}/></a>
    <button className="ml-4 md:hidden" aria-expanded={open} aria-controls="nav" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
      {open ? <X/> : <Menu/>}
    </button>
  </header>
}
