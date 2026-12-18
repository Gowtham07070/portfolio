export const github = 'https://github.com/Gowtham07070'
export const blog = 'https://blog.xphirobotics.com/blog/act-vs-smolvla-on-so-101/'

export const featured = [
  {
    title: 'CloudForge CI/CD on AWS',
    stack: 'GitHub Actions · Docker · Terraform · AWS',
    url: github + '/cloudforge-cicd-aws',
    description: 'I built a pipeline that runs tests, linting and Trivy scans before publishing a Docker image to GitHub Container Registry (GHCR). A zero-downtime AWS Auto Scaling instance refresh rolls out the image. The pipeline verifies the live commit SHA and supports one-click rollback.',
    details: 'My Terraform modules provision the VPC, ALB, Auto Scaling and IAM. I used keyless GitHub OIDC access, SSM Session Manager in place of SSH, IMDSv2 and encrypted volumes. CI runs terraform validate, TFLint and Checkov.',
  },
  {
    title: 'CloudForge Linux Ops',
    stack: 'Bash · systemd · Nginx · Prometheus · Grafana',
    url: github + '/cloudforge-linux-ops',
    description: 'I automated Ubuntu deployments with systemd, Nginx and UFW. Releases switch atomically via symlinks and roll back automatically if health checks fail. I verified backups and added shell tests and ShellCheck to CI.',
    details: 'I set up Prometheus, Alertmanager and Grafana with six alert rules, including one that predicts when a disk will fill. I also wrote a failure drill script, recovery runbook and incident report template.',
  },
]

export const enterprise = [
  ['Egocentric Data Management Platform', 'I built REST APIs for authentication, sessions, recorder devices and metadata processing, helped move large media workflows from NAS to S3-compatible object storage and optimized database queries.'],
  ['AI Data Annotation Platform', 'I developed APIs for annotation workflows and dashboard reports, implemented role-based permissions and improved backend performance.'],
  ['xPhi Robotics Research & Engineering Blog', 'I worked on the engineering blog covering egocentric data pipelines, robot learning benchmarks and action-labelling studies.', blog],
  ['Enterprise Administration Portal', 'I built responsive administration modules with secure REST API integration, authentication and user management.'],
  ['Business Workflow Management System', 'I implemented backend CRUD APIs, validation and authentication, and debugged application issues to improve stability.'],
]
