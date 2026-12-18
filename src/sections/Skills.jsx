const skills = {
  Frontend: 'React.js, Next.js, JavaScript, HTML5, CSS3, Bootstrap, AngularJS',
  'Backend & data': 'Node.js, Express.js, RESTful APIs, Web Services, JWT authentication, role-based access control (RBAC), MongoDB (NoSQL), MySQL',
  Cloud: 'Microsoft Azure (Virtual Machines, Network Security Groups, networking), Amazon Web Services (EC2, VPC, ALB, Auto Scaling, IAM, SSM), S3-compatible object storage',
  'DevOps & infrastructure': 'Docker, Docker Compose, GitHub Actions, CI/CD, Terraform, Nginx, systemd, PM2, Git, GitHub, Postman, VS Code',
  'Monitoring & security': 'Prometheus, Grafana, Alertmanager, Trivy, least-privilege IAM, GitHub OIDC, UFW firewall',
  'Linux & scripting': 'Ubuntu Linux, Bash, Python, cron, log analysis, ShellCheck',
  Languages: 'JavaScript, Python, Java, C, C++',
  'Currently learning': 'Kubernetes, Ansible',
}

export default function Skills() {
  return <section id="skills">
    <h2>Technical <em>skills</em></h2>
    <dl>{Object.entries(skills).map(([name, list]) => <div key={name} className="split">
      <dt className="text-sand">{name}</dt>
      <dd className="copy">{list}</dd>
    </div>)}</dl>
  </section>
}
