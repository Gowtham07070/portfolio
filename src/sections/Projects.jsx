import { ArrowUpRight, Plus } from 'lucide-react'
import { featured, enterprise } from '../data/projects'

export default function Projects() {
  return <section id="projects">
    <h2>Selected <em>projects</em></h2>
    <div className="grid gap-5 md:grid-cols-2">
      {featured.map(({title, stack, url, description, details}, index) =>
        <article key={title} className="rounded-2xl bg-sand p-7 text-black last:bg-stone-100 lg:p-10">
          <a href={url} className="flex items-center justify-between text-sm hover:underline">0{index + 1} / GitHub <ArrowUpRight/></a>
          <h3 className="mt-12">{title}</h3>
          <p className="mb-6 text-sm">{stack}</p>
          <p className="leading-relaxed">{description}</p>
          <details className="mt-6 border-t border-black/20 pt-4">
            <summary>{index ? 'Monitoring & recovery' : 'Infrastructure & security'}<Plus/></summary>
            <p className="mt-4 leading-relaxed">{details}</p>
          </details>
        </article>
      )}
    </div>
    <h3 className="mt-16 mb-6">Enterprise work</h3>
    {enterprise.map(([name, description, url]) =>
      <details key={name} className="border-t border-white/20 py-6">
        <summary className="text-lg">{name}<Plus/></summary>
        <p className="copy mt-4 max-w-2xl">{description}</p>
        {url && <a className="mt-4 inline-block text-sand" href={url}>Visit blog ↗</a>}
      </details>
    )}
    <div className="split"><span className="label">Additional projects</span>
      <p className="copy">Trading Platform · Real-Time Video &amp; Chat Application · Professional Social Networking Platform</p>
    </div>
  </section>
}
