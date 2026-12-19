// Edit this file to replace the sample text with your own information.
// Put images and your résumé in frontend/public, then use paths such as /portrait.jpg.
export const portfolio = {
  name: '[Your name]',
  targetRole: '[Target role: Software / DevOps Intern]',
  introduction: '[Short introduction: Share what you are studying, what you are building, and the internship role you are seeking.]',
  portraitUrl: '',
  portraitAlt: '',
  resumeUrl: '',
  focusDescription: '[Short explanation: Connect your coursework, projects, and learning goals to the role you seek.]',
  focusAreas: [
    { title: 'Interests', text: '[Your interests, e.g. Backend APIs and cloud automation]', icon: 'interest' },
    { title: 'Skills', text: '[Your languages, frameworks, and engineering skills]', icon: 'skill' },
    { title: 'Learning Goals', text: '[What you are learning next]', icon: 'goal' },
  ],
  education: '[Degree, major, and university]',
  educationDetail: '[Expected graduation date and relevant coursework]',
  interests: '[Areas of software engineering or DevOps you enjoy exploring]',
  skills: ['[Skill 1]', '[Skill 2]', '[Skill 3]', '[Skill 4]'],
  tools: ['[Tool 1]', '[Tool 2]', '[Tool 3]', '[Tool 4]'],
  contactMessage: '[Your internship availability and the best way to reach you]',
  email: '',
  githubUrl: '',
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
    title: '[Project title 1]',
    term: '[Term / Year 1]',
    year: '[Year 1]',
    role: '[Your role]',
    shortDescription: '[What this project does, the problem it solves, and the main tools used.]',
    summary: '[A short overview of the project and who it serves.]',
    problem: '[The problem or technical goal.]',
    contribution: '[What you personally designed, built, or automated.]',
    tools: ['[Tool / Skill 1]', '[Tool / Skill 2]', '[Tool / Skill 3]'],
    outcome: '[The result, evidence of impact, and what you learned.]',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'deployed_code',
  },
  {
    id: 2,
    featured: true,
    title: '[Project title 2]',
    term: '[Term / Year 2]',
    year: '[Year 2]',
    role: '[Your role]',
    shortDescription: '[What this project does, your role, and the main tools used.]',
    summary: '[A short overview of the project and who it serves.]',
    problem: '[The problem or technical goal.]',
    contribution: '[What you personally designed, built, or automated.]',
    tools: ['[Tool / Skill 1]', '[Tool / Skill 2]', '[Tool / Skill 3]'],
    outcome: '[The result, evidence of impact, and what you learned.]',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'monitoring',
  },
  {
    id: 3,
    featured: false,
    title: '[Project title 3]',
    term: '[Term / Year 3]',
    year: '[Year 3]',
    role: '[Your role]',
    shortDescription: '[What this project does, your role, and the main tools used.]',
    summary: '[A short overview of the project and who it serves.]',
    problem: '[The problem or technical goal.]',
    contribution: '[What you personally designed, built, or automated.]',
    tools: ['[Tool / Skill 1]', '[Tool / Skill 2]', '[Tool / Skill 3]'],
    outcome: '[The result, evidence of impact, and what you learned.]',
    screenshotUrl: '',
    screenshotAlt: '',
    previewSymbol: 'code_blocks',
  },
]
