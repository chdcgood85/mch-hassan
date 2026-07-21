export const profile = {
  name: 'Michael Hassan',
  title: 'Senior Software Engineer · Fintech Backend',
  location: 'Camarillo, CA',
  remote: 'Open to US Remote',
  email: 'mch.hassan.dev@gmail.com',
  phone: '(432) 555-7814',
  linkedin: 'https://www.linkedin.com/in/michael-hassan-291692411/',
  github: 'https://github.com/mauricio0607',
  summary:
    'Senior Backend Engineer with 10+ years of experience building fintech APIs, payment operations tooling, reconciliation workflows, and cloud backend platforms. Strong hands-on background in Python, FastAPI, Django, PostgreSQL, Redis, Kafka, AWS, Kubernetes, and event-driven architecture.',
  heroSupport:
    'ACH workflows, embedded banking APIs, ledger consistency, and cloud platforms built for reliability at scale.',
}

export const about = {
  heading: 'About',
  body: 'I design and ship backend systems for regulated payment flows — from ACH lifecycle tracking and webhook delivery to reconciliation, exception queues, and ops investigation tools. Experienced with compliance-minded delivery, observability, and practical AI-assisted support for financial operations teams.',
}

export type Project = {
  id: string
  company: string
  role: string
  period: string
  location: string
  blurb: string
  image: string
  imageAlt: string
  bullets: string[]
  tech: string[]
}

export const projects: Project[] = [
  {
    id: 'treasury-prime',
    company: 'Treasury Prime',
    role: 'Senior Software Engineer',
    period: '04/2024 – Present',
    location: 'San Francisco, CA (Remote)',
    blurb:
      'Embedded banking platform connecting fintech companies with bank partners, accounts, payment rails, webhooks, and financial infrastructure APIs.',
    image: '/projects/ach-payments.png',
    imageAlt: 'ACH payment rails and status flow visualization',
    bullets: [
      'Owned backend services for ACH payment lifecycle tracking, account activity, payment status updates, webhook delivery, and bank partner event processing.',
      'Built payment operations APIs for transaction search, settlement review, return tracking, and exception queues — reducing repeated manual lookups by roughly 22%.',
      'Designed reconciliation workflows across ledger events, bank callbacks, webhook states, and customer-facing statuses.',
      'Implemented idempotent event handlers, retries, and dead-letter handling — cutting duplicate or stuck payment-event issues by about 28%.',
    ],
    tech: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Kafka',
      'AWS',
      'ECS',
      'EKS',
      'Terraform',
      'OpenTelemetry',
      'Datadog',
    ],
  },
  {
    id: 'google',
    company: 'Google',
    role: 'Senior Software Engineer',
    period: '02/2020 – 03/2024',
    location: 'Mountain View, CA (Remote)',
    blurb:
      'Google Cloud internal developer platform team supporting service ownership, deployment readiness, observability, and operational tooling.',
    image: '/projects/banking-api.png',
    imageAlt: 'Cloud platform API and service infrastructure visualization',
    bullets: [
      'Built backend services for service registration, ownership metadata, deployment readiness, and operational status APIs.',
      'Reworked high-traffic internal APIs with Redis caching, batched reads, and async workers — improving median latency by roughly 35%.',
      'Improved GKE deployment workflows with safer rollout checks, environment validation, and Terraform-backed infrastructure.',
      'Added OpenTelemetry, Prometheus, and Grafana observability — reducing time spent tracing health issues by about 25%.',
    ],
    tech: [
      'Python',
      'Go',
      'Redis',
      'GKE',
      'Kubernetes',
      'Docker',
      'Terraform',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
    ],
  },
  {
    id: 'flex',
    company: 'Flex',
    role: 'Backend Software Engineer',
    period: '11/2018 – 01/2020',
    location: 'Austin, TX (Remote)',
    blurb:
      'Business finance platform supporting business banking, credit workflows, payment activity, expense operations, and finance automation.',
    image: '/projects/ledger-reconciliation.png',
    imageAlt: 'Ledger and payment reconciliation visualization',
    bullets: [
      'Built Django services for business onboarding, account setup, payment activity, card workflows, and internal review queues.',
      'Developed GraphQL and REST APIs for business profiles, transactions, payment events, and finance operations dashboards.',
      'Designed Kafka and AWS SQS/SNS workflows for transaction updates, billing events, and operational automation.',
      'Simplified onboarding state transitions — improving completion of reviewed onboarding cases by roughly 18%.',
    ],
    tech: [
      'Python',
      'Django',
      'GraphQL',
      'PostgreSQL',
      'Redis',
      'Kafka',
      'AWS SQS/SNS',
      'Datadog',
    ],
  },
  {
    id: 'beyond-finance',
    company: 'Beyond Finance',
    role: 'Backend Software Engineer',
    period: '10/2016 – 10/2018',
    location: 'Chicago, IL',
    blurb:
      'Financial services platform supporting debt resolution workflows, customer onboarding, payment operations, document review, and servicing tools.',
    image: '/projects/ops-dashboard.png',
    imageAlt: 'Payment operations and investigation dashboard visualization',
    bullets: [
      'Built Django backends for onboarding, account servicing, payment status tracking, document intake, and KYC support.',
      'Improved reporting query performance through indexing, cleanup, and async processing — reducing heavy queries by roughly 30%.',
      'Built OCR-assisted document intake with upload tracking, validation, reviewer queues, and exception handling.',
      'Implemented AWS ECS, Lambda, CloudWatch, and Terraform deployments with Datadog observability for ops teams.',
    ],
    tech: [
      'Python',
      'Django',
      'PostgreSQL',
      'Redis',
      'AWS ECS',
      'Lambda',
      'Terraform',
      'Datadog',
    ],
  },
]

export type ExperienceItem = {
  company: string
  role: string
  period: string
  location: string
  summary: string
}

export const experience: ExperienceItem[] = [
  {
    company: 'Treasury Prime',
    role: 'Senior Software Engineer',
    period: '04/2024 – Present',
    location: 'San Francisco, CA (Remote)',
    summary:
      'ACH lifecycle, reconciliation, webhook reliability, payment ops tooling, and cloud observability on an embedded banking platform.',
  },
  {
    company: 'Google',
    role: 'Senior Software Engineer',
    period: '02/2020 – 03/2024',
    location: 'Mountain View, CA (Remote)',
    summary:
      'Internal Cloud developer platform — ownership metadata, deployment readiness, latency work, and GKE observability.',
  },
  {
    company: 'Flex',
    role: 'Backend Software Engineer',
    period: '11/2018 – 01/2020',
    location: 'Austin, TX (Remote)',
    summary:
      'Business banking backends, GraphQL/REST APIs, Kafka event workflows, and finance operations tooling.',
  },
  {
    company: 'Beyond Finance',
    role: 'Backend Software Engineer',
    period: '10/2016 – 10/2018',
    location: 'Chicago, IL',
    summary:
      'Onboarding and servicing APIs, OCR document intake, reporting performance, and AWS deployment improvements.',
  },
  {
    company: 'Avant',
    role: 'Software Engineering Intern',
    period: '06/2015 – 08/2016',
    location: 'Chicago, IL',
    summary: 'Early software engineering experience in consumer finance.',
  },
]

export const education = {
  degree: 'Bachelor of Science in Computer Science',
  school: 'University of Illinois Chicago',
  period: '2012 – 2016',
  location: 'Chicago, IL',
}

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: 'Backend & APIs',
    items: [
      'Python',
      'FastAPI',
      'Django',
      'Flask',
      'GraphQL',
      'REST',
      'SQLAlchemy',
      'gRPC',
      'Go',
    ],
  },
  {
    title: 'Cloud & Infrastructure',
    items: [
      'AWS',
      'EKS',
      'ECS',
      'Lambda',
      'RDS',
      'DynamoDB',
      'S3',
      'Docker',
      'Kubernetes',
      'Terraform',
      'GitHub Actions',
    ],
  },
  {
    title: 'Databases & Messaging',
    items: [
      'PostgreSQL',
      'Redis',
      'Kafka',
      'RabbitMQ',
      'DynamoDB',
      'SQS/SNS',
    ],
  },
  {
    title: 'Observability & DevOps',
    items: [
      'Datadog',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
      'CloudWatch',
      'CI/CD',
      'ArgoCD',
    ],
  },
  {
    title: 'AI & Retrieval',
    items: [
      'LangChain',
      'RAG',
      'Semantic Search',
      'Vector Search',
      'LLM Workflows',
      'Document Intelligence',
    ],
  },
  {
    title: 'Security & Compliance',
    items: [
      'SOC2',
      'PCI-DSS',
      'RBAC',
      'MFA',
      'Audit Logging',
      'Encryption',
    ],
  },
]

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]
