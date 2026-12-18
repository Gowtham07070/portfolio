import { ArrowUpRight } from 'lucide-react'
import { blog, github } from '../data/projects'

export default function Socials() {
  return <div className="flex gap-5 text-sm md:gap-8">
    {Object.entries({GitHub: github, LinkedIn: 'https://linkedin.com/in/gowtham-n', Blog: blog}).map(([name, url]) =>
      <a className="flex items-center gap-1" key={name} href={url}>{name}<ArrowUpRight size={15} className="text-sand"/></a>
    )}
  </div>
}
