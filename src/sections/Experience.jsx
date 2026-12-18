const roles = [
  ['Apr 2026 – Present', 'Full Stack Developer', [
    'I build and maintain responsive React modules and Node.js/Express services for enterprise MERN applications. My REST APIs handle authentication, sessions, devices and metadata, with JWT and role-based access control.',
    'I run four React frontends behind an Nginx reverse proxy and a PM2-managed Node.js API on an Azure VM. I manage NSG rules and environment settings and planned a move from East US to Central India to reduce latency.',
    'I troubleshoot Azure networking, Linux permissions, Docker, Nginx and environment variables, optimize MongoDB queries and helped migrate media from NAS to S3-compatible storage.',
    'I built a cross-platform bulk video upload CLI in Bash, Python and Windows batch with a live terminal dashboard for large transfers.',
  ]],
  ['Sep 2025 – Mar 2026', 'Full Stack Development Intern', [
    'I developed MERN modules and API endpoints with MongoDB integration and request validation, fixed defects and supported testing and production deployments.',
  ]],
]

export default function Experience() {
  return <section id="experience">
    <h2>Experience</h2>
    {roles.map(([dates, title, points]) => <article className="split" key={title}>
      <span className="label">{dates}</span>
      <div>
        <h3>{title}</h3>
        <p className="mb-6 text-sand">Inventics Software Pvt. Ltd. · Bengaluru, India</p>
        {points.map(point => <p className="copy mb-4" key={point}>{point}</p>)}
      </div>
    </article>)}
  </section>
}
