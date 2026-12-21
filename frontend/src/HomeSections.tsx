import { ArrowUpRight, Briefcase, Compass, Cpu, GitBranch, GraduationCap, Mail, Terminal, Wrench } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import AsciiArt from './AsciiArt'
import { portfolio, projects } from './content'
import './home-sections.css'

const focusIcons = {
  interest: Compass,
  skill: Cpu,
  goal: Terminal,
} as const

function SectionLabel({ children }: { children: string }) {
  return <p className="home-section-label">{children}</p>
}

function ContactOption({
  label,
  value,
  icon: Icon,
  href,
  isPrimary = false,
}: {
  label: string
  value: string
  icon: typeof Mail
  href: string
  isPrimary?: boolean
}) {
  const content = (
    <>
      <span className="contact-option-main">
        <Icon size={16} aria-hidden="true" />
        <span className="contact-option-meta">
          <small>{label}</small>
          <strong>{value}</strong>
        </span>
      </span>
      {href && <ArrowUpRight size={16} className="contact-option-arrow" aria-hidden="true" />}
    </>
  )

  return href ? (
    <a
      className={`contact-option${isPrimary ? ' is-primary' : ''}`}
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
    >
      {content}
    </a>
  ) : (
    <div className="contact-option is-muted">{content}</div>
  )
}

function HomeSections() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <>
      <section className="focus-section" aria-labelledby="focus-title">
        <div className="home-section-container">
          <div className="section-header-row">
            <div>
              <SectionLabel>// 01. FOCUS_MAP</SectionLabel>
              <h2 id="focus-title">What I’m learning and building</h2>
            </div>
            <p className="section-header-copy">{portfolio.focusDescription}</p>
          </div>

          <div className="focus-grid">
            {portfolio.focusAreas.map((area, index) => {
              const Icon = focusIcons[area.icon as keyof typeof focusIcons] ?? Cpu
              return (
                <article className="focus-cell" key={area.title}>
                  <div className="focus-cell-top">
                    <span className="focus-index">01.{index + 1}</span>
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="selected-section home-section-container" aria-labelledby="selected-title">
        <div className="selected-heading">
          <div>
            <SectionLabel>// 02. SELECTED_SYSTEMS</SectionLabel>
            <h2 id="selected-title">Selected projects</h2>
          </div>
          <a className="home-text-link" href="/projects">
            <span>All projects ({projects.length})</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="selected-list">
          {featuredProjects.map((project, index) => (
            <article className="selected-row" key={project.id}>
              <div className="selected-row-main">
                <div className="selected-row-meta">
                  <span className="selected-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="selected-term">{project.term}</span>
                  <Badge variant="outline" className="font-mono text-[11px]">{project.role}</Badge>
                </div>
                <h3>
                  <a href={`/projects?project=${project.id}`}>{project.title}</a>
                </h3>
                <p>{project.shortDescription}</p>
                <div className="tag-list" aria-label={`Technologies used in ${project.title}`}>
                  {project.tools.slice(0, 6).map((tool) => (
                    <Badge key={tool} variant="secondary" className="font-mono text-[11px]">
                      {tool}
                    </Badge>
                  ))}
                </div>
                <a className="home-text-link selected-detail-link" href={`/projects?project=${project.id}`}>
                  <span>Inspect architecture &amp; outcome</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className={`project-preview${project.screenshotUrl ? '' : ' ascii-preview'}`}>
                {project.screenshotUrl ? (
                  <img
                    className="project-preview-image"
                    src={project.screenshotUrl}
                    alt={project.screenshotAlt || `Preview of ${project.title}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <AsciiArt kind={project.previewSymbol} />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section" aria-labelledby="about-title">
        <div className="home-section-container">
          <div className="section-header-row">
            <div>
              <SectionLabel>// 03. ABOUT_SPEC</SectionLabel>
              <h2 id="about-title">Background &amp; stack</h2>
            </div>
          </div>

          <div className="about-grid">
            <article className="about-block">
              <h3>
                <GraduationCap size={18} aria-hidden="true" />
                <span>Education</span>
              </h3>
              <p className="about-primary">{portfolio.education}</p>
              <p className="about-mono">{portfolio.educationDetail}</p>
            </article>

            <article className="about-block">
              <h3>
                <Compass size={18} aria-hidden="true" />
                <span>Engineering Interests</span>
              </h3>
              <p className="about-primary">{portfolio.interests}</p>
            </article>

            <article className="about-block">
              <h3>
                <Cpu size={18} aria-hidden="true" />
                <span>Core Skills</span>
              </h3>
              <div className="tag-list">
                {portfolio.skills.map((skill) => (
                  <Badge key={skill} variant="outline" className="font-mono text-[11px]">
                    {skill}
                  </Badge>
                ))}
              </div>
            </article>

            <article className="about-block">
              <h3>
                <Wrench size={18} aria-hidden="true" />
                <span>DevOps &amp; Tooling</span>
              </h3>
              <div className="tag-list">
                {portfolio.tools.map((tool) => (
                  <Badge key={tool} variant="secondary" className="font-mono text-[11px]">
                    {tool}
                  </Badge>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-outer home-section-container" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div className="contact-copy">
            <SectionLabel>// 04. GET_IN_TOUCH</SectionLabel>
            <h2 id="contact-title">Let’s connect about internship opportunities</h2>
            <p>{portfolio.contactMessage}</p>
          </div>

          <div className="contact-options" aria-label="Contact details">
            <ContactOption
              label="EMAIL"
              value={portfolio.email || 'Not configured'}
              icon={Mail}
              href={portfolio.email ? `mailto:${portfolio.email}` : ''}
              isPrimary
            />
            <ContactOption
              label="GITHUB"
              value={portfolio.githubUrl ? 'github.com/IICeGM' : 'GitHub profile'}
              icon={GitBranch}
              href={portfolio.githubUrl}
            />
            <ContactOption
              label="LINKEDIN"
              value={portfolio.linkedinUrl ? 'LinkedIn profile' : 'Coming soon'}
              icon={Briefcase}
              href={portfolio.linkedinUrl}
            />
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeSections
