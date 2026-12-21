import { useEffect, useMemo, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import AsciiArt from './AsciiArt'
import { portfolio, projects } from './content'
import { pageForProject, PROJECTS_PER_PAGE, searchProjects } from './projectCatalog'
import './projects.css'

function selectedProjectFromUrl() {
  const id = Number(new URLSearchParams(window.location.search).get('project'))
  return projects.find((project) => project.id === id)?.id ?? projects[0].id
}

export default function ProjectsPage() {
  const [selectedId, setSelectedId] = useState(selectedProjectFromUrl)
  const [search, setSearch] = useState('')
  const matchingProjects = useMemo(() => searchProjects(projects, search), [search])
  const selected = matchingProjects.find((project) => project.id === selectedId) ?? matchingProjects[0]
  const { page, pageCount, visibleProjects } = pageForProject(matchingProjects, selected?.id ?? 0)

  useEffect(() => {
    const syncSelection = () => {
      setSearch('')
      setSelectedId(selectedProjectFromUrl())
    }
    window.addEventListener('popstate', syncSelection)
    return () => window.removeEventListener('popstate', syncSelection)
  }, [])

  function selectProject(id: number, replace = false) {
    if (id === selectedId) return
    const url = new URL(window.location.href)
    url.searchParams.set('project', String(id))
    if (replace) window.history.replaceState(null, '', url)
    else window.history.pushState(null, '', url)
    setSelectedId(id)
  }

  function updateSearch(value: string) {
    const matches = searchProjects(projects, value)
    setSearch(value)
    if (matches.length > 0 && !matches.some((project) => project.id === selectedId)) {
      selectProject(matches[0].id, true)
    }
  }

  return (
    <div className="projects-page">
      <div className="projects-container">
        <header className="projects-intro">
          <p className="projects-eyebrow">// PROJECTS_ARCHIVE</p>
          <h1>Projects</h1>
          <p className="projects-intro-desktop">
            Select a project from the timeline to explore its goal, my contribution, tools, and outcome.
          </p>
          <p className="projects-intro-mobile">Tap a project to view its details below.</p>
        </header>

        <div className="projects-layout">
          <div className="projects-list-panel">
            <label className="projects-search-label" htmlFor="project-search">
              Search projects
            </label>
            <Input
              id="project-search"
              type="search"
              placeholder="Title, role, or tool"
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
            />
            <p className="projects-result-count" aria-live="polite">
              {matchingProjects.length === 1 ? '1 project' : `${matchingProjects.length} projects`}
              {search.trim() ? ' found' : ''}
            </p>
            {visibleProjects.length > 0 && (
              <nav className="projects-timeline" aria-label="Project timeline">
                {visibleProjects.map((project) => (
                  <button
                    className={`projects-timeline-item${selected.id === project.id ? ' is-selected' : ''}`}
                    key={project.id}
                    type="button"
                    aria-pressed={selected.id === project.id}
                    aria-controls="selected-project"
                    onClick={() => selectProject(project.id)}
                  >
                    <span className="projects-timeline-term">{project.term}</span>
                    <span className="projects-timeline-title">{project.title}</span>
                    <span className="projects-timeline-role">{project.role}</span>
                    <span className="projects-timeline-year">{project.year}</span>
                  </button>
                ))}
              </nav>
            )}
            {matchingProjects.length === 0 && (
              <p className="projects-no-results">No projects match your search.</p>
            )}
            {pageCount > 1 && (
              <nav className="projects-pagination" aria-label="Project pages">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page === 0}
                  onClick={() => selectProject(matchingProjects[(page - 1) * PROJECTS_PER_PAGE].id)}
                >
                  Previous
                </Button>
                <span>
                  Page {page + 1} of {pageCount}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page === pageCount - 1}
                  onClick={() => selectProject(matchingProjects[(page + 1) * PROJECTS_PER_PAGE].id)}
                >
                  Next
                </Button>
              </nav>
            )}
          </div>

          {selected ? (
            <article className="projects-detail" id="selected-project" aria-live="polite">
              <header className="projects-detail-header">
                <div className="projects-detail-topline">
                  <span className="projects-eyebrow">{selected.term}</span>
                  <span className="projects-selected-label">Selected project</span>
                </div>
                <h2>{selected.title}</h2>
                <p className="projects-summary">{selected.summary}</p>
              </header>

              <div className={`projects-preview${selected.screenshotUrl ? '' : ' ascii-preview'}`}>
                {selected.screenshotUrl ? (
                  <img
                    className="projects-preview-image"
                    src={selected.screenshotUrl}
                    alt={selected.screenshotAlt || `Screenshot of ${selected.title}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <AsciiArt kind={selected.previewSymbol} />
                )}
              </div>

              <div className="projects-info-grid">
                <section className="projects-info-box">
                  <h3>Problem or goal</h3>
                  <p>{selected.problem}</p>
                </section>
                <section className="projects-info-box">
                  <h3>Role &amp; contribution</h3>
                  <p>{selected.contribution}</p>
                </section>
              </div>

              <section className="projects-tools">
                <h3>Tools &amp; skills used</h3>
                <div className="projects-tools-list">
                  {selected.tools.map((tool) => (
                    <Badge key={tool} variant="secondary" className="font-mono text-[11px]">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </section>

              <section className="projects-info-box projects-outcome">
                <h3>Outcome &amp; what was learned</h3>
                <p>{selected.outcome}</p>
              </section>

              <div className="projects-contact">
                <div>
                  <h3>Want to talk through this project?</h3>
                  <p>
                    {portfolio.email
                      ? `Reach out at ${portfolio.email}.`
                      : 'Find my contact details on the home page.'}
                  </p>
                </div>
                <Button asChild className="swiss-primary-button">
                  <a href="/#contact">Get in touch</a>
                </Button>
              </div>
            </article>
          ) : (
            <div className="projects-empty-detail">Try a different search to see project details.</div>
          )}
        </div>
      </div>
    </div>
  )
}
