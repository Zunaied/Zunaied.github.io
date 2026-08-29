import { PERSON } from './profile.js';

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

// Identity lives in profile.js so the build-time SEO plugin can read the same
// facts under bare Node; only the base-path-aware asset URLs are added here.
export const PROFILE = {
  firstName: PERSON.firstName,
  lastName: PERSON.lastName,
  jobTitle: PERSON.jobTitle,
  tagline: PERSON.tagline,
  location: `${PERSON.location.city}, ${PERSON.location.country}`,
  email: PERSON.email,
  phone: PERSON.phone,
  github: PERSON.github,
  linkedin: PERSON.linkedin,
  medium: PERSON.medium,
  photo: `${import.meta.env.BASE_URL}${PERSON.photoFile}`,
  resume: `${import.meta.env.BASE_URL}${PERSON.resumeFile}`,
};

export const ABOUT = {
  lead: 'BSc in Information Communications Engineering with deep expertise in Cloud and DevOps. Currently building resilient infrastructure at Tiger IT Bangladesh, deploying ML models, and orchestrating distributed systems at scale.',
  support:
    'Eager to contribute to reputed organizations, leveraging cloud architecture, automation, and modern DevOps practices to deliver real engineering impact.',
  stats: [
    { num: '3+', label: 'Years Experience' },
    { num: 'AWS', label: 'Certified SAA-C03' },
    { num: '3', label: 'Cloud Platforms' },
  ],
};

export const EXPERIENCE = [
  {
    company: 'Tiger IT Bangladesh Ltd',
    role: 'Associate DevOps Engineer',
    period: 'February 2025 – Present',
    highlights: [
      'Worked on Govt. Project infrastructure',
      'Deployed & maintained Java apps using WildFly',
      'Deployed ML (YoloV7) models via NVIDIA Triton + MLflow',
      'Worked with Docker, MinIO, Elasticsearch, Kafka, Apache Kudu',
      'Monitored with Nagios, OpenTelemetry, Loki, Grafana, Prometheus',
      'Worked with ScyllaDB and PostgreSQL databases',
      'Configured Rundeck for backup & restore operations',
    ],
  },
  {
    company: 'RedDot Digital Limited',
    role: 'Operations Engineer (Contract)',
    period: 'December 2023 – May 2024',
    highlights: [
      'Worked in Robi Cloud Platform, solved client problems',
      'Implemented cloud solutions and conducted POCs',
      'Client onboarding and smooth infrastructure operations',
      'Worked with pre-sales & post-sales teams',
      'Wrote Dockerfiles and used Grafana to visualize cluster resources',
    ],
  },
  {
    company: 'Huawei Technologies Co Ltd',
    role: 'Cloud Solution Architect (Internship)',
    period: 'March 2023 – August 2023',
    highlights: [
      'Experienced in cloud solution architecture & design',
      'Server migration and deploying solutions',
      'Created cloud-native images for Oracle Linux and RHEL',
      'Server management (Windows/Linux)',
      'Networking for cloud resources and resolving cloud service issues',
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'East West University',
    degree: 'BSc in Information Communications Engineering',
    period: 'January 2019 – January 2023',
  },
  {
    institution: 'Uttara United College',
    degree: 'HSC — Science',
    period: '2015 – 2017',
  },
  {
    institution: 'CUF School and College',
    degree: 'SSC — Science',
    period: '2004 – 2015',
  },
];

export const SKILLS = [
  {
    category: 'Cloud Platforms',
    items: ['AWS', 'Huawei Cloud', 'Robi Cloud'],
    detail: 'VPC, ELB, S3, VPN, NAT, Auto Scaling, IAM, Serverless, DR, Backup & Recovery',
  },
  {
    category: 'DevOps Tools',
    items: ['Docker', 'Kubernetes', 'Jenkins', 'Ansible', 'Helm', 'Git'],
    detail: 'CI/CD Pipelines, Logging & Monitoring, Container Orchestration',
  },
  {
    category: 'Linux OS',
    items: ['RHEL', 'Oracle Linux', 'CentOS', 'Ubuntu', 'SUSE Linux', 'Cloud Linux'],
    detail: 'Server management, Cloud-native image creation, System administration',
  },
  {
    category: 'Monitoring',
    items: ['Grafana', 'Prometheus', 'Nagios', 'OpenTelemetry', 'Loki'],
    detail: 'Application, systems and services observability at scale',
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'ScyllaDB', 'MySQL', 'MongoDB'],
    detail: 'Production database management and optimization',
  },
  {
    category: 'Programming',
    items: ['Python', 'C++', 'SQL', 'Bash', 'Java', 'C'],
    detail: 'Scripting, automation, and backend development',
  },
  {
    category: 'Machine Learning',
    items: ['YoloV7', 'MLflow', 'NVIDIA Triton', 'Feature Engineering'],
    detail: 'Model deployment, parameter tuning, and performance tracking',
  },
  {
    category: 'Networking',
    items: ['TCP/IP', 'CIDR', 'OSI Model', 'ACLs', 'Network Security'],
    detail: 'Cloud networking, subnetting, and IP addressing',
  },
];

export const CERTIFICATION = {
  title: 'AWS Solutions Architect Associate',
  code: 'SAA-C03',
  issuer: 'Amazon Web Services Training and Certification',
  date: 'September 2024',
  badge:
    'https://images.credly.com/size/340x340/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png',
  url: 'https://www.credly.com/badges/4f5ff4a7-8082-4e23-b338-a7796b954e52/public_url',
};

export const PROJECTS = [
  {
    title: 'Email Spam-Ham Classifier',
    category: 'ML / NLP',
    description:
      'End-to-end NLP pipeline classifying 5,169 SMS messages. Applied TF-IDF vectorization and trained 11+ ML models including Naive Bayes, SVM, Random Forest, XGBoost. Achieved 98.1% accuracy with Extra Trees and 100% precision with Multinomial Naive Bayes.',
    tech: ['Python', 'NLP', 'TF-IDF', 'Scikit-learn', 'XGBoost', 'SVM'],
    url: 'https://github.com/Zunaied/spam-or-ham-classifier-Using-Machine-Learning-with-app-interface',
  },
  {
    title: 'REST API — CI/CD Orchestration',
    category: 'DevOps / Cloud',
    description:
      'Designed and deployed a REST API exposing health status, hostname, datetime, version, and live weather data for Dhaka. Built a full CI/CD pipeline using Jenkins with GitHub webhook integration for automatic Kubernetes and Docker deployments.',
    tech: ['Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'GitHub Webhooks'],
    url: 'https://github.com/Zunaied/Devops-task-v1',
  },
  {
    title: 'Two-Tier Flask Application',
    category: 'DevOps / Backend',
    description:
      'Python Flask app paired with MySQL 5.7 database in a containerized two-tier deployment. Demonstrates container orchestration and production-grade database management patterns.',
    tech: ['Python', 'Flask', 'MySQL 5.7', 'Docker'],
    url: 'https://github.com/Zunaied/two-tier-flask-app',
  },
  {
    title: 'Three-Tier App on AWS-EKS',
    category: 'Cloud / Architecture',
    description:
      'React, NodeJS and MongoDB application deployed as a three-tier architecture using AWS-EKS cluster. Showcases full cloud-native microservices patterns with production-grade Kubernetes orchestration.',
    tech: ['React', 'NodeJS', 'MongoDB', 'AWS-EKS', 'Kubernetes'],
    url: 'https://github.com/Zunaied/TWSThreeTierAppChallenge',
  },
];
