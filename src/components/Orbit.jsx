import { useState } from 'react'
import { Infinity as DevOps, BellRing, Settings, FileCheck, Clock, Shield, Network } from 'lucide-react'
import {
  SiReact, SiNextdotjs, SiHtml5, SiCss3, SiTailwindcss, SiJavascript,
  SiDocker, SiKubernetes, SiAmazonaws, SiMicrosoftazure, SiGithubactions,
  SiTerraform, SiNginx, SiGit, SiGithub, SiNodedotjs, SiExpress, SiMongodb,
  SiMysql, SiPython, SiLinux, SiBootstrap, SiAngular, SiPostman, SiVisualstudiocode,
  SiPrometheus, SiGrafana, SiTrivy, SiUbuntu, SiGnubash, SiC, SiCplusplus,
  SiAnsible, SiJsonwebtokens, SiPm2, SiOpenjdk,
} from 'react-icons/si'
import './orbit.css'

const technologies = [
    ['React', SiReact], ['Next.js', SiNextdotjs], ['Tailwind CSS', SiTailwindcss],
    ['Node.js', SiNodedotjs], ['Docker', SiDocker], ['HTML5', SiHtml5],
    ['CSS3', SiCss3], ['JavaScript', SiJavascript],
    ['AWS', SiAmazonaws], ['Azure', SiMicrosoftazure], ['Terraform', SiTerraform],
    ['GitHub', SiGithub], ['Kubernetes', SiKubernetes], ['MongoDB', SiMongodb],
    ['Linux', SiLinux], ['Python', SiPython], ['Git', SiGit], ['Nginx', SiNginx],
    ['Ansible', SiAnsible], ['MySQL', SiMysql], ['GitHub Actions', SiGithubactions],
    ['AngularJS', SiAngular], ['Bootstrap', SiBootstrap], ['Express', SiExpress],
    ['JWT', SiJsonwebtokens], ['Java', SiOpenjdk], ['C', SiC], ['C++', SiCplusplus],
    ['Postman', SiPostman], ['VS Code', SiVisualstudiocode], ['Grafana', SiGrafana],
    ['Prometheus', SiPrometheus], ['Alertmanager', BellRing], ['Trivy', SiTrivy],
    ['PM2', SiPm2], ['Ubuntu', SiUbuntu], ['Bash', SiGnubash], ['systemd', Settings],
    ['ShellCheck', FileCheck], ['cron', Clock], ['UFW', Shield], ['REST APIs', Network],
  ['DevOps', DevOps],
]

// Percent positions keep the irregular spacing stable across renders.
const positions = [
  [33,30,13],[68,16,9],[58,49,12],[20,63,9],[78,67,12],[12,41,9],
  [49,76,8],[85,34,8],[41,56,11],[52,23,7],[71,38,6],[32,84,8],
  [88,52,7],[26,46,7],[45,10,6],[61,87,7],[8,72,6],[75,85,5],
  [92,19,5],[41,91,5],[19,18,6],[55,6,4],[8,27,4],[31,70,5],
  [95,43,4],[46,38,5],[16,85,4],[64,61,5],[80,9,4],[6,56,5],
  [21,76,4],[87,78,4],[34,14,4],[55,64,4],[73,53,4],[67,75,4],
  [94,64,4],[54,95,4],[35,42,4],[80,24,4],[57,35,4],[39,68,4],
  [22,5,7],
]

export default function Orbit() {
  const [active, setActive] = useState('')
  return (
    <div className="orbit" role="group" aria-label="Technology stack">
      {technologies.map(([name, Icon], index) => {
        const [x, y, size] = positions[index]
        // A moving stream feeds the lowest positions first. Nearby icons
        // share a current, with a slight spread across the stream.
        const release = (100 - y) * 12.5 + 45 * Math.sin(index * 2.4)
        const current = Math.sin(release / 135)
        const inlet = 50 + current * 10 + (x - 50) * .17
        const distance = inlet - x
        const wave = Math.sin(x * .105 + release / 210)
        return (
          <button key={name} type="button" className="tech-icon"
            aria-label={name} aria-pressed={active === name}
            style={{left: x + '%', top: y + '%', '--size': size + 'cqw',
              '--release': release + 'ms', '--fall': (860 + y * 3.5) + 'ms',
              '--height': -(y + 12) + 'cqw', '--inlet': distance + 'cqw',
              '--bend': (distance * .76 + 5 * current) + 'cqw',
              '--eddy': (-distance * .075 + wave) + 'cqw',
              '--wave': (1.8 + wave * 1.2) + 'cqw', '--tilt': distance * .65 + 'deg',
              '--delay': -(index % 9) * .63 + 's', '--tone': .26 + size * .055}}
            onClick={() => setActive(active === name ? '' : name)}
            onBlur={() => setActive('')}
            onPointerLeave={event => { if (event.pointerType === 'mouse') setActive('') }}
            onKeyDown={event => { if (event.key === 'Escape') setActive('') }}>
            <Icon aria-hidden="true" />
            <span aria-hidden="true" style={{left: x > 80 ? 'auto' : x < 20 ? 0 : '50%',
              right: x > 80 ? 0 : 'auto', translate: x > 80 || x < 20 ? '0' : '-50%'}}>{name}</span>
          </button>
        )
      })}
    </div>
  )
}

