import { UserRound } from 'lucide-react'
import { portfolio } from './content'
import HomeSections from './HomeSections'
import ProjectsPage from './ProjectsPage'
import resumeIcon from './assets/layout/resume.svg'
import arrowIcon from './assets/layout/arrow.svg'
import './portfolio.css'

const isProjectsPage = window.location.pathname.replace(/\/$/, '') === '/projects'
const currentYear = new Date().getFullYear()

function Navigation() {
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <a href="/" aria-current={!isProjectsPage ? 'page' : undefined}>Home</a>
      <a href="/projects" aria-current={isProjectsPage ? 'page' : undefined}>Projects</a>
      <a href="/#about">About</a>
      <a href="/#contact">Contact</a>
    </nav>
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="site-brand" href="/" aria-label="Go to home page">
          <span className="site-logo" aria-hidden="true">//</span>
          <span>{portfolio.name}</span>
        </a>
        <Navigation />
        {portfolio.resumeUrl ? (
          <a className="resume-button" href={portfolio.resumeUrl} target="_blank" rel="noreferrer">
            <img src={resumeIcon} alt="" /> View résumé
          </a>
        ) : (
          <button className="resume-button" disabled title="Add your résumé to enable this link">
            <img src={resumeIcon} alt="" /> View résumé
          </button>
        )}
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero site-container" aria-labelledby="intro-heading">
      {portfolio.portraitUrl ? (
        <img className="hero-portrait" src={portfolio.portraitUrl} alt={portfolio.portraitAlt || `Portrait of ${portfolio.name}`} />
      ) : (
        <div className="portrait-placeholder">
          <UserRound aria-hidden="true" size={48} strokeWidth={3} />
          <span>[Portrait placeholder]</span>
          <small>1:1 ratio</small>
        </div>
      )}
      <div className="hero-intro">
        <span className="hero-status"><span aria-hidden="true" /> {portfolio.targetRole}</span>
        <h1 id="intro-heading">Hi, I’m {portfolio.name}.</h1>
        <p>{portfolio.introduction}</p>
        <div className="hero-actions">
          <a className="portfolio-button primary-button" href="/projects">View projects <img src={arrowIcon} alt="" /></a>
          {portfolio.resumeUrl ? (
            <a className="portfolio-button secondary-button" href={portfolio.resumeUrl} target="_blank" rel="noreferrer">View résumé</a>
          ) : (
            <button className="portfolio-button secondary-button" disabled title="Add your résumé to enable this link">View résumé</button>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <p>{portfolio.name} · {currentYear}</p>
        <nav aria-label="Footer navigation">
          <a href="/">Home</a><a href="/projects">Projects</a><a href="/#about">About</a><a href="/#contact">Contact</a>
        </nav>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        {isProjectsPage ? <ProjectsPage /> : <><Hero /><HomeSections /></>}
      </main>
      <Footer />
    </>
  )
}

export default App
