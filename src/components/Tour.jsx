import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './tour.css'

// Follow the live layout. Each pair of positions defines a slow reading
// interval, connected to the next one by a faster sweep.
function route() {
  const height = innerHeight
  const end = document.documentElement.scrollHeight - height
  const points = [[0, 0]]
  let elapsed = 0
  function move(y, ms, sweep = false) {
    elapsed += ms
    points.push([elapsed, Math.min(end, Math.max(points.at(-1)[1], y)), sweep])
  }
  move(0, 1200)
  const blocks = document.querySelectorAll('.hero, #projects, #about, #experience, #skills, #contact')
  blocks.forEach((block, i) => {
    const rect = block.getBoundingClientRect()
    const top = rect.top + scrollY
    const start = i ? Math.min(end, top - height * .035) : 0
    const last = Math.max(start + height * .08, top + rect.height - height)
    if (i) move(start, 750, true)
    const distance = (last - start) / height
    if (start === end) return
    move(last, 560 + Math.min(2500, distance * 1100))
  })
  move(end, 850)
  return points
}

export default function Tour({ finish }) {
  const controls = useRef(null)
  useLayoutEffect(() => {
    let frame
    let points
    let start
    let stopped = false
    const node = controls.current
    const scroll = top => window.scrollTo({ top, behavior: 'instant' })
    const done = () => {
      stopped = true
      cancelAnimationFrame(frame)
      scroll(0)
      finish(false)
    }
    function tick(now) {
      start ??= now
      const time = now - start
      const duration = points.at(-1)[0]
      node.style.setProperty('--progress', Math.min(1, time / duration))
      if (time >= duration) return done()
      const index = points.findIndex(([t]) => t > time)
      const [t0, y0] = points[index - 1]
      const [t1, y1, sweep] = points[index]
      const p = (time - t0) / (t1 - t0)
      const mix = sweep ? p - .72 * Math.sin(2 * Math.PI * p) / (2 * Math.PI) : p
      scroll(y0 + mix * (y1 - y0))
      frame = requestAnimationFrame(tick)
    }
    const onKey = event => {
      if (event.key === 'Escape') done()
    }
    const measure = () => { points = route() }
    scroll(0)
    document.fonts.ready.then(() => {
      if (stopped) return
      measure()
      frame = requestAnimationFrame(tick)
    })
    window.addEventListener('resize', measure)
    window.addEventListener('keydown', onKey)
    const button = node.querySelector('button')
    button.addEventListener('click', done)
    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', measure)
      window.removeEventListener('keydown', onKey)
      button.removeEventListener('click', done)
    }
  }, [finish])

  return <div className="tour" ref={controls}>
    <button className="tour-skip">Skip intro <ArrowUpRight size={15}/></button>
    <div className="tour-progress" />
  </div>
}




