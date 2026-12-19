import interestIcon from './assets/home/b8575.svg'
import skillIcon from './assets/home/720d0.svg'
import goalIcon from './assets/home/0d12d.svg'
import projectArrow from './assets/home/5791d.svg'
import emailIcon from './assets/home/df380.svg'
import darkArrow from './assets/home/23b37.svg'
import githubIcon from './assets/home/79f3d.svg'
import lightArrow from './assets/home/c84fa.svg'
import linkedinIcon from './assets/home/924dd.svg'
import AsciiArt from './AsciiArt'
import { portfolio, projects } from './content'
import './home-sections.css'

const focusIcons: Record<string, string> = { interest: interestIcon, skill: skillIcon, goal: goalIcon }
const focusClasses: Record<string, string> = { interest: 'interests', skill: 'skills', goal: 'goals' }

function SectionLabel({ children }: { children: string }) {
  return <p className="home-section-label">{children}</p>
}

function Symbol({ children }: { children: string }) {
  return <span className="home-symbol" aria-hidden="true">{children}</span>
}

function ContactOption({ label, icon, arrow, href, className = '' }: { label: string; icon: string; arrow: string; href: string; className?: string }) {
  const content = <><span><img src={icon} alt="" />{label}</span>{href && <img src={arrow} alt="" />}</>
  return href
    ? <a className={`contact-option ${className}`} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}>{content}</a>
    : <div className={`contact-option ${className}`}>{content}</div>
}

function HomeSections() {
  return (
    <>
      <section className="focus-section" aria-labelledby="focus-title">
        <div className="home-section-container focus-layout">
          <div className="focus-map">
            <div className="focus-map-header"><strong>// learning_overview</strong><span>Interests · Skills · Goals</span></div>
            <div className="focus-cards">
              {portfolio.focusAreas.map((area) => (
                <article className={`focus-card ${focusClasses[area.icon] ?? ''}`} key={area.title}>
                  <h3><img src={focusIcons[area.icon]} alt="" />{area.title}</h3>
                  <p>{area.text}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="focus-copy">
            <SectionLabel>// 01. focus_map</SectionLabel>
            <h2 id="focus-title">What I’m learning<br className="desktop-break" /> and building</h2>
            <p>{portfolio.focusDescription}</p>
          </div>
        </div>
      </section>

      <section className="selected-section home-section-container" aria-labelledby="selected-title">
        <div className="selected-heading">
          <div><SectionLabel>// 02. selected_work</SectionLabel><h2 id="selected-title">Selected projects</h2></div>
          <a className="home-text-link all-projects" href="/projects">All projects <img src={projectArrow} alt="" /></a>
        </div>
        <div className="project-cards">
          {projects.filter((project) => project.featured).map((project) => (
            <article className="home-project" key={project.id}>
              <div className={`project-preview${project.screenshotUrl ? '' : ' ascii-preview'}`}>
                {project.screenshotUrl ? <img className="project-preview-image" src={project.screenshotUrl} alt="" loading="lazy" decoding="async" /> : <AsciiArt kind={project.previewSymbol} />}
              </div>
              <div className="home-project-copy"><h3>{project.title}</h3><p>{project.shortDescription}</p></div>
              <a className="home-text-link project-link" href={`/projects?project=${project.id}`}>See details <img src={projectArrow} alt="" /></a>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section" aria-labelledby="about-title">
        <div className="home-section-container">
          <SectionLabel>// 03. about_me</SectionLabel><h2 id="about-title">About</h2>
          <div className="about-cards">
            <article className="about-card"><h3><Symbol>school</Symbol>Education</h3><div><p>{portfolio.education}</p><p className="education-detail">{portfolio.educationDetail}</p></div></article>
            <article className="about-card"><h3><Symbol>interests</Symbol>Interests</h3><p>{portfolio.interests}</p></article>
            <article className="about-card"><h3><Symbol>code_blocks</Symbol>Skills</h3><div className="tag-list">{portfolio.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>
            <article className="about-card"><h3><Symbol>build</Symbol>Tools</h3><div className="tag-list tool-tags">{portfolio.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></article>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-outer home-section-container" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div className="contact-copy"><SectionLabel>// 04. get_in_touch</SectionLabel><h2 id="contact-title">Let’s connect about<br className="desktop-break" /> internship opportunities</h2><p>{portfolio.contactMessage}</p></div>
          <div className="contact-options" aria-label="Contact details">
            <ContactOption label={portfolio.email || '[Email address]'} icon={emailIcon} arrow={darkArrow} href={portfolio.email ? `mailto:${portfolio.email}` : ''} className="email" />
            <ContactOption label={portfolio.githubUrl ? 'GitHub profile' : '[GitHub profile]'} icon={githubIcon} arrow={lightArrow} href={portfolio.githubUrl} />
            <ContactOption label={portfolio.linkedinUrl ? 'LinkedIn profile' : '[LinkedIn profile]'} icon={linkedinIcon} arrow={lightArrow} href={portfolio.linkedinUrl} />
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeSections
