import { useState } from 'react'
import { ArrowRight, FileText, Moon, Sun } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { portfolio } from './content'
import HeroPanel from './HeroPanel'
import HomeSections from './HomeSections'
import ProjectsPage from './ProjectsPage'
import { applyTheme, getInitialTheme, type Theme } from './theme'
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

function Header({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="site-brand" href="/" aria-label="Go to home page">
          <span className="site-logo" aria-hidden="true">//</span>
          <span>{portfolio.name}</span>
        </a>

        <Navigation />

        <div className="site-header-controls">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="font-mono text-[11px] tracking-wider"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
            <span>{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </Button>

          {portfolio.resumeUrl ? (
            <Button asChild variant="outline" size="sm">
              <a href={portfolio.resumeUrl} target="_blank" rel="noreferrer">
                <FileText size={14} aria-hidden="true" />
                <span className="resume-label">View résumé</span>
              </a>
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled
              title="Add your résumé to enable this link"
            >
              <FileText size={14} aria-hidden="true" />
              <span className="resume-label">Résumé</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero site-container" aria-labelledby="intro-heading">
        <div className="hero-intro">
          <Badge variant="secondary" className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>[00] {portfolio.targetRole}</span>
          </Badge>

          <h1 id="intro-heading">
            Building systems,<br />
            APIs &amp; infrastructure.
          </h1>
          <p className="hero-lead">{portfolio.introduction}</p>

          <div className="hero-actions">
            <Button asChild size="lg" className="swiss-primary-button h-11 px-5 text-sm font-semibold">
              <a href="/projects">
                <span>Explore projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Button>

            {portfolio.githubUrl && (
              <Button asChild variant="outline" size="lg" className="h-11 px-5 text-sm font-semibold">
                <a href={portfolio.githubUrl} target="_blank" rel="noreferrer">
                  <span>GitHub</span>
                </a>
              </Button>
            )}

            {portfolio.resumeUrl && (
              <Button asChild variant="secondary" size="lg" className="h-11 px-5 text-sm font-semibold">
                <a href={portfolio.resumeUrl} target="_blank" rel="noreferrer">
                  <span>View résumé</span>
                </a>
              </Button>
            )}
          </div>
        </div>

        <HeroPanel />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <p>{portfolio.name.toUpperCase()} // {currentYear}</p>
        <nav aria-label="Footer navigation">
          <a href="/">Home</a>
          <a href="/projects">Projects</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>
      </div>
    </footer>
  )
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content">
        {isProjectsPage ? <ProjectsPage /> : <><Hero /><HomeSections /></>}
      </main>
      <Footer />
    </div>
  )
}

export default App
