// Edit this file to replace the sample text with your own information.
// Put images and your résumé in frontend/public, then use paths such as /portrait.jpg.
export const portfolio = {
  name: 'Gritsada Moeithaisong',
  targetRole: 'Software, DevOps & AI Engineering Intern',
  introduction:
    'Digital Science and Technology student at Mahidol University and former AI Engineer Intern at GoFive. I build full-stack web apps, containerized Kubernetes deployments, and AI-assisted developer workflows.',
  portraitUrl: '',
  portraitAlt: '',
  resumeUrl: '',
  focusDescription:
    'Combining coursework in algorithms, databases, and machine learning with hands-on projects in full-stack development, Kubernetes GitOps, and LLM evaluation workflows.',
  focusAreas: [
    {
      title: 'Interests',
      text: 'Full-stack engineering, DevOps & GitOps, AI evaluation, and data science',
      icon: 'interest',
    },
    {
      title: 'Skills',
      text: 'Python, TypeScript, Java, SQL, React, Spring Boot, PostgreSQL, Docker & k3s',
      icon: 'skill',
    },
    {
      title: 'Learning Goals',
      text: 'PostgreSQL API design, automated CI/CD pipelines, and production deployment',
      icon: 'goal',
    },
  ],
  education: 'B.Sc. in Digital Science and Technology (DST), Faculty of ICT — Mahidol University',
  educationDetail: '2024–Present · GPA 3.36/4.00 · DSA, Database Systems, Machine Learning, Software Engineering',
  interests:
    'Building reliable backend services, automating CI/CD and Kubernetes (k3s / Argo CD) deployments, and applying LLMs and computer vision to real workflows.',
  skills: [
    'Python',
    'TypeScript',
    'Java',
    'SQL',
    'React',
    'Node.js',
    'Spring Boot',
    'PostgreSQL',
    'LLM Evaluation',
    'Computer Vision',
  ],
  tools: [
    'Docker',
    'Kubernetes (k3s)',
    'GitHub Actions',
    'Argo CD',
    'Git & GitHub',
    'Linux (Ubuntu)',
    'Firebase',
    'Supabase',
    'Postman',
    'Jira',
  ],
  contactMessage:
    'Looking for Software Engineering, DevOps, or AI Engineering internship opportunities. Reach out by email or explore my repositories on GitHub.',
  email: 'gritsada772@gmail.com',
  githubUrl: 'https://github.com/IICeGM',
  linkedinUrl: '',
}

export type Project = {
  id: number
  featured: boolean
  title: string
  term: string
  year: string
  role: string
  shortDescription: string
  summary: string
  problem: string
  contribution: string
  tools: string[]
  outcome: string
  screenshotUrl: string
  screenshotAlt: string
  previewSymbol: string
}

export const projects: Project[] = [
  {
    id: 1,
    featured: true,
    title: 'TCGCardShop — Cloud-Native Full-Stack Platform',
    term: 'Academic / Personal · 2026',
    year: '2026',
    role: 'Full-Stack & DevOps Developer',
    shortDescription:
      'A trading card marketplace built with React, TypeScript, Spring Boot, and PostgreSQL, containerized with Docker and deployed to self-hosted k3s via Argo CD.',
    summary:
      'Full-stack trading card marketplace supporting shopping carts, checkout, and seller workflows with an automated CI/CD and GitOps deployment pipeline.',
    problem:
      'Build an end-to-end e-commerce platform while practicing containerization, automated image publishing, and declarative Kubernetes deployment.',
    contribution:
      'Built the React/TypeScript frontend, Spring Boot REST APIs, and PostgreSQL persistence; created multi-stage Dockerfiles, GitHub Actions workflows pushing to GHCR, and deployed on k3s/Proxmox with Argo CD, Traefik Ingress, and Cloudflare Tunnel.',
    tools: [
      'React',
      'TypeScript',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
      'Kubernetes (k3s)',
      'GitHub Actions',
      'Argo CD',
      'Traefik',
      'Cloudflare Tunnel',
    ],
    outcome:
      'Delivered a working marketplace with automated GHCR image builds and secure external access over Cloudflare Tunnel via GitOps.',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'deployed_code',
  },
  {
    id: 2,
    featured: true,
    title: 'GoFive — AI Engineering & Automation Workflows',
    term: 'May 2026 – Jul 2026',
    year: '2026',
    role: 'AI Engineer Intern',
    shortDescription:
      'Built LLM evaluation, VLM-based visual regression, and automated DeepSource code-analysis workflows during my internship at GoFive.',
    summary:
      'Internal AI-assisted engineering workflows designed to improve model evaluation, UI regression detection, and pre-submission code quality checks.',
    problem:
      'Manual model comparisons, UI screenshot checks, and repetitive code-quality fixes slowed down engineering review cycles.',
    contribution:
      'Developed an LLM evaluation workflow comparing multi-model outputs against ground truth with a judge model; built a vision-language visual regression workflow generating Jira reports; and implemented an automated DeepSource rule fixer for changed files before code submission.',
    tools: ['LLM Evaluation', 'Vision-Language Models', 'DeepSource', 'Jira', 'Claude Code'],
    outcome:
      'Streamlined human review of LLM outputs, surfaced UI regressions directly in Jira, and automated high-confidence code fixes before pull requests.',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'monitoring',
  },
  {
    id: 3,
    featured: false,
    title: 'OUNJAI — Health & Emergency Tracking App',
    term: 'Feb 2026 – Apr 2026',
    year: '2026',
    role: 'Mobile & API Collaborator',
    shortDescription:
      'Cross-platform Flutter healthcare app with health history visualization, SOS location alerts, and Gemini-powered medical device reading extraction.',
    summary:
      'A collaborative healthcare application for tracking vitals, visualizing medical history, and sending emergency SOS notifications with live location sharing.',
    problem:
      'Patients often record blood pressure, pulse, and glucose readings manually from device screens and need quick emergency escalation.',
    contribution:
      'Collaborated on Flutter/Dart UI and emergency features backed by Firebase and Supabase, and integrated a Gemini-powered API to extract blood pressure, pulse, and glucose values from photos of medical devices.',
    tools: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Gemini API'],
    outcome:
      'Combined image-based vital extraction with real-time SOS alerts and persistent health tracking in one mobile workflow.',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'code_blocks',
  },
  {
    id: 4,
    featured: false,
    title: 'GAME4U — Game Store Web Application',
    term: 'Aug 2025 – Nov 2025',
    year: '2025',
    role: 'Team Lead & Full-Stack Developer',
    shortDescription:
      'Led a 4-developer team to build an e-commerce game store with React, Node.js, Tailwind CSS, MySQL, authentication, and an admin dashboard.',
    summary:
      'Full-stack e-commerce web application for browsing and purchasing games, complete with role-based authentication and inventory administration.',
    problem:
      'Coordinate a four-person student engineering team to deliver a structured web application with clean data modeling and version control.',
    contribution:
      'Established the Git workflow and task delegation, built RESTful APIs with Node.js and React UI from Figma wireframes, implemented login/registration, and designed the MySQL schema for users, inventory, and transactions.',
    tools: ['React', 'Node.js', 'Tailwind CSS', 'MySQL', 'RESTful APIs', 'Git', 'Figma'],
    outcome:
      'Delivered a working storefront and admin CRUD dashboard while gaining hands-on experience leading team Git workflows.',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'deployed_code',
  },
  {
    id: 5,
    featured: false,
    title: 'SmartSeat AI — Real-Time Seating Detection',
    term: 'Hackathon 2026 · Final Round',
    year: '2026',
    role: 'Computer Vision Collaborator',
    shortDescription:
      'Real-time food court seating availability and queue length detection prototype using YOLOv8 for MUICT & The Mall Hackathon 2026.',
    summary:
      'Computer vision prototype built for MUICT & The Mall Hackathon 2026 to help visitors locate open seating and gauge queue lengths in real time.',
    problem:
      'Crowded food courts make it hard for visitors to find available tables and estimate waiting times without walking the entire floor.',
    contribution:
      'Collaborated on the YOLOv8 detection pipeline to identify occupied vs. available seats and estimate queue lengths from video feeds.',
    tools: ['Python', 'YOLOv8', 'Computer Vision'],
    outcome:
      'Reached the Final Round of MUICT & The Mall Hackathon 2026 with a working real-time seating detection prototype.',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'monitoring',
  },
  {
    id: 6,
    featured: false,
    title: 'Neural Network from Scratch',
    term: 'Coursework · 2026',
    year: '2026',
    role: 'Developer',
    shortDescription:
      'Feedforward neural network implemented from scratch in Python and NumPy for nonlinear binary classification.',
    summary:
      'An educational machine learning implementation for Advanced Mathematics and Statistics for Data Science without high-level DL frameworks.',
    problem:
      'Understand the exact matrix calculus and optimization mechanics behind neural networks rather than treating deep learning libraries as black boxes.',
    contribution:
      'Implemented forward propagation, backpropagation, gradient-based parameter updates, and train/test evaluation workflows using pure NumPy.',
    tools: ['Python', 'NumPy', 'Machine Learning'],
    outcome:
      'Strengthened foundational understanding of gradient computation, activation functions, and model evaluation.',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'code_blocks',
  },
  {
    id: 7,
    featured: false,
    title: 'Computer Shop Inventory System',
    term: 'Jun 2025 – Jul 2025',
    year: '2025',
    role: 'Database Designer',
    shortDescription:
      'Normalized 3NF relational database design, ER/EER modeling, SQL extraction queries, and data dictionary for inventory management.',
    summary:
      'Database engineering project modeling business processes and inventory data structures for a computer retail shop.',
    problem:
      'Reduce data redundancy and standardize inventory tracking across products, suppliers, and stock transactions.',
    contribution:
      'Analyzed business requirements, designed conceptual ER/EER diagrams, normalized the schema to 3NF, wrote SQL extraction queries, and compiled a formal data dictionary.',
    tools: ['SQL', 'ER/EER Modeling', 'Database Design', 'Data Dictionary'],
    outcome:
      'Produced a clean, normalized relational design and reusable SQL queries supporting consistent inventory reporting.',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'code_blocks',
  },
]
