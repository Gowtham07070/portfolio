import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Socials from '../components/Socials'

export default function Contact() {
  return <footer id="contact" className="py-16">
    <h2>Let’s <em>talk.</em></h2>
    <a className="flex items-center gap-2 text-[clamp(1rem,4vw,4rem)] tracking-tight" href="mailto:gowtham07rio@gmail.com">gowtham07rio@gmail.com <ArrowUpRight className="size-[1em]"/></a>
    <a className="mt-4 inline-block text-sand" href="tel:+916363597340">+91 6363597340</a>
    <div className="mt-16 flex justify-between"><Socials/><a href="#home" aria-label="Back to top"><ArrowUp/></a></div>
  </footer>
}
