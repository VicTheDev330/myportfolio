export interface Capability {
  id: string;
  title: string;
  description: string;
  iconName: 'cloud' | 'git-branch' | 'shield' | 'terminal';
}

export interface SkillCategory {
  id: string;
  name: string;
  shortLabel: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  impactMetric: string;
  summary: string;
  techStack: string[];
  architectureSteps: string[];
  highlights: string[];
  githubUrl: string;
  diagramType: 'pipeline' | 'ansible' | 'autoscaling';
}

export interface MetricItem {
  value: string;
  label: string;
  context: string;
  iconName: 'award' | 'activity' | 'trending-down' | 'zap';
}

export interface CertificationItem {
  title: string;
  issuer: string;
  detail: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export const PORTFOLIO_PROFILE = {
  firstName: 'Victor',
  lastName: 'Johnson',
  fullName: 'Victor Johnson',
  initials: 'VJ',
  role: 'Cloud & DevOps Engineer',
  subRole: 'RHCSA Certified · AWS & Linux Automation',
  location: 'Kottayam, Kerala',
  email: 'victorjohnson2004@gmail.com',
  phone: '+91 755 891 6232',
  githubUrl: 'https://github.com/',
  linkedinUrl: 'https://www.linkedin.com/',
  resumePdfUrl: '/Victor_Johnson_Resume.pdf',
  availability: 'Open to Junior Cloud / DevOps Roles',
  heroPitch:
    'RHCSA-certified Cloud & DevOps engineer automating AWS infrastructure, containerized CI/CD deployments, and hardened Linux server environments.',
  aboutHeadline:
    'Automating scalable cloud infrastructure and resilient Linux systems.',
  aboutBio: [
    'I am a Red Hat Certified System Administrator (RHCSA) and Cloud & DevOps Intern at IPSR Solutions Ltd with hands-on experience managing multi-instance AWS environments, Infrastructure as Code, and automated Linux server provisioning.',
    'From cutting idle EC2 compute costs by 30% with Lambda and CloudWatch scheduling to reducing manual operations by 60% through Auto Scaling and scoring 96/100 in the RHELX troubleshooting challenge, I focus on building repeatable, secure, and observable infrastructure.',
  ],
};

export const QUICK_FACTS = [
  { label: 'Name', value: 'Victor Johnson', icon: 'user' as const },
  { label: 'Current Role', value: 'Cloud & DevOps Intern', icon: 'briefcase' as const },
  { label: 'Email', value: 'victorjohnson2004@gmail.com', icon: 'mail' as const, href: 'mailto:victorjohnson2004@gmail.com' },
  { label: 'Location', value: 'Kottayam, Kerala', icon: 'map-pin' as const },
  { label: 'Certification', value: 'RHCSA (ID: 260-050-828)', icon: 'award' as const },
  { label: 'Availability', value: 'Open to Junior Roles', icon: 'check-circle' as const },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Infrastructure',
    description:
      'Managing EC2, VPC networking, IAM, S3, and RDS backed by Auto Scaling Groups and Application Load Balancers.',
    iconName: 'cloud',
  },
  {
    id: 'cicd-iac',
    title: 'CI/CD & Infrastructure as Code',
    description:
      'Provisioning repeatable environments with Terraform and automating GitHub-to-Docker deployments via Jenkins pipelines.',
    iconName: 'git-branch',
  },
  {
    id: 'ansible-hardening',
    title: 'Configuration & Hardening',
    description:
      'Writing reusable Ansible roles to automate LEMP stacks, SFTP-only isolated hosting, and Let’s Encrypt SSL.',
    iconName: 'shield',
  },
  {
    id: 'linux-rca',
    title: 'Linux Ops & Root Cause Analysis',
    description:
      'Diagnosing Apache, Nginx, and session faults on RHEL systems alongside Bash monitoring and SNS alerting.',
    iconName: 'terminal',
  },
];

export const FEATURED_TECH_STRIP = [
  { name: 'AWS', category: 'Cloud' },
  { name: 'Terraform', category: 'IaC' },
  { name: 'Docker', category: 'Containers' },
  { name: 'Ansible', category: 'Automation' },
  { name: 'Jenkins', category: 'CI/CD' },
  { name: 'RHEL Linux', category: 'OS' },
  { name: 'Nginx', category: 'Web' },
  { name: 'Python', category: 'Code' },
  { name: 'Git & GitHub', category: 'SCM' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cloud',
    name: 'Cloud (AWS)',
    shortLabel: 'Cloud',
    items: ['EC2', 'S3', 'RDS', 'IAM', 'Lambda', 'CloudWatch', 'VPC', 'Auto Scaling', 'ALB', 'SNS'],
  },
  {
    id: 'devops',
    name: 'DevOps & Automation',
    shortLabel: 'DevOps',
    items: ['Terraform (IaC)', 'Ansible', 'Jenkins (CI/CD)', 'Docker', 'Docker Compose', 'Git', 'GitHub'],
  },
  {
    id: 'os-scripting',
    name: 'OS & Scripting',
    shortLabel: 'OS & Scripting',
    items: ['RHEL (Linux)', 'Windows', 'Bash / Shell Scripting', 'Root Cause Analysis'],
  },
  {
    id: 'web-hosting',
    name: 'Web & Hosting',
    shortLabel: 'Web & Hosting',
    items: ['Nginx (Reverse Proxy)', 'Apache', 'WordPress', 'LAMP / LEMP Stack', "Let's Encrypt SSL", 'SFTP Isolation'],
  },
  {
    id: 'programming',
    name: 'Programming',
    shortLabel: 'Programming',
    items: ['Python', 'PHP', 'JavaScript', 'HTML', 'CSS'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'devops-wordpress-pipeline',
    title: 'DevOps WordPress Deployment Pipeline',
    subtitle: 'Terraform · Jenkins · Docker · AWS EC2',
    impactMetric: '3-Container Stack · Full IaC & CI/CD',
    summary:
      'End-to-end automated deployment pipeline provisioning AWS EC2 via Terraform and orchestrating containerized WordPress, MySQL, and Nginx reverse proxy via Jenkins and Docker Compose.',
    techStack: ['Terraform', 'Jenkins', 'Docker', 'Docker Compose', 'AWS EC2', 'Nginx', 'GitHub'],
    architectureSteps: ['GitHub Push', 'Jenkins CI', 'Terraform EC2', 'Docker Compose', 'Nginx Proxy'],
    highlights: [
      'Provisioned AWS EC2 instances and security groups with Terraform (init / plan / apply) for repeatable infrastructure setup.',
      'Configured a Jenkins pipeline on EC2 to pull code from GitHub and trigger Docker Compose deployment over SSH.',
      'Orchestrated a 3-container stack (WordPress, MySQL, Nginx) with Nginx routing HTTP traffic as a reverse proxy.',
      'Diagnosed and documented root-cause fixes for 3 real deployment failures: WordPress redirect loop, Jenkins plugin compatibility, and SSH permission errors.',
    ],
    githubUrl: 'https://github.com/',
    diagramType: 'pipeline',
  },
  {
    id: 'ansible-wordpress-hosting',
    title: 'Automated WordPress Hosting via Ansible',
    subtitle: 'Ansible · RHEL Linux · LEMP · Let’s Encrypt',
    impactMetric: '2 hrs → <10 min Provisioning (~80% Faster)',
    summary:
      'Zero-touch Ansible automation and reusable roles provisioning hardened multi-site LEMP environments with isolated user directories, SFTP-only access, and automated HTTPS.',
    techStack: ['Ansible', 'RHEL Linux', 'Nginx', 'MySQL 10.6', 'PHP 8+', 'WordPress', "Let's Encrypt SSL"],
    architectureSteps: ['Ansible Playbook', 'LEMP Stack', 'SFTP Isolation', 'Certbot SSL', 'Multi-Site Ready'],
    highlights: [
      'Cut server provisioning time from ~2 hours to under 10 minutes by automating a complete LEMP stack (Nginx, MySQL 10.6, PHP 8+).',
      'Hardened hosting across 3+ sites with isolated user directories and SFTP-only access, reducing shared-access attack surface to zero.',
      'Automated SSL certificate issuance and renewal via Let’s Encrypt for HTTPS across all hosted domains.',
      'Built reusable Ansible roles reducing new WordPress environment deployment time by ~80% (under 15 minutes).',
    ],
    githubUrl: 'https://github.com/',
    diagramType: 'ansible',
  },
  {
    id: 'aws-autoscaling-cost-automation',
    title: 'AWS Auto Scaling & Cost Automation Suite',
    subtitle: 'AWS Lambda · CloudWatch · ASG · Bash · SNS',
    impactMetric: '30% Cost Cut · 60% Less Manual Ops',
    summary:
      'Production-style AWS operations suite built during internship—combining Auto Scaling, scheduled Lambda EC2 power management, and Bash-driven S3 sync and disk alerting.',
    techStack: ['AWS EC2', 'Auto Scaling', 'ALB', 'Lambda', 'CloudWatch', 'S3', 'SNS', 'Bash'],
    architectureSteps: ['CloudWatch Cron', 'Lambda Trigger', 'ASG + ALB', 'Bash S3 Sync', 'SNS Alert (>80%)'],
    highlights: [
      'Configured Auto Scaling Groups and Application Load Balancer across 5+ EC2 instances, cutting manual intervention by 60%.',
      'Implemented Lambda + CloudWatch scheduling to auto-start/stop EC2 instances, reducing idle compute costs by ~30%.',
      'Deployed 3+ Apache/Nginx web applications backed by AWS RDS with VPC and IAM security group controls.',
      'Built Bash shell scripts for S3 synchronization and disk monitoring, triggering SNS email alerts above 80% disk usage.',
    ],
    githubUrl: 'https://github.com/',
    diagramType: 'autoscaling',
  },
];

export const IMPACT_METRICS: MetricItem[] = [
  {
    value: '96/100',
    label: 'RHELX Challenge Score',
    context: 'Red Hat live Linux troubleshooting',
    iconName: 'award',
  },
  {
    value: '60%',
    label: 'Manual Ops Reduced',
    context: 'Via AWS Auto Scaling & ALB',
    iconName: 'activity',
  },
  {
    value: '30%',
    label: 'EC2 Cost Reduction',
    context: 'Lambda + CloudWatch scheduling',
    iconName: 'trending-down',
  },
  {
    value: '<10 min',
    label: 'LEMP Provisioning',
    context: 'Down from ~2 hrs using Ansible',
    iconName: 'zap',
  },
];

export const EXPERIENCE = {
  role: 'Cloud & DevOps Intern',
  company: 'IPSR Solutions Ltd',
  period: 'Present',
  bullets: [
    'Managed AWS infrastructure across 5+ EC2 instances, configuring IAM users, security groups, and VPC networking across lab and project environments.',
    'Configured Auto Scaling Groups and Application Load Balancer, improving application availability and cutting manual intervention by 60%.',
    'Implemented Lambda + CloudWatch scheduling to auto start/stop EC2 instances, reducing idle compute costs by ~30%.',
    'Deployed and maintained 3+ web applications using Apache, Nginx, LAMP stack, and WordPress backed by AWS RDS.',
    'Built Bash shell scripts for S3 synchronization and disk monitoring, triggering SNS email alerts when disk usage exceeded 80%.',
    'Diagnosed and resolved issues across 3 Linux servers including Apache configuration errors and session faults with documented root cause analysis.',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Red Hat Certified System Administrator (RHCSA)',
    issuer: 'Red Hat',
    detail: 'Verification ID: 260-050-828',
  },
  {
    title: 'CloudOps (AWS) Training',
    issuer: 'IPSR Solutions Ltd',
    detail: 'EC2, VPC, IAM, S3, RDS, Lambda & Auto Scaling',
  },
  {
    title: 'DevOps Tools Training',
    issuer: 'IPSR Solutions Ltd',
    detail: 'Docker, Terraform, Ansible, Jenkins & Git',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Karnataka College of Management and Science',
    period: '2022 – 2025',
  },
  {
    degree: 'Higher Secondary',
    institution: 'Gurukul Mount Public School',
    period: '2021 – 2022',
  },
];

export const ACHIEVEMENT = {
  title: 'RHELX – Red Hat Linux Server Troubleshooting Challenge',
  score: '96 / 100',
  summary:
    'Scored 96/100 in RHELX "Fix the Trouble"—a multi-day, hands-on Red Hat troubleshooting event focused on real-time Linux server issue resolution and structured root cause analysis.',
  highlights: [
    'Recognized for precise debugging of Apache configuration errors and session termination issues under timed lab conditions.',
  ],
};
