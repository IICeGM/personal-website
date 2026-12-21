import type { Project } from './content'

export const PROJECTS_PER_PAGE = 6

export function searchProjects(projects: readonly Project[], search: string): Project[] {
  const terms = search.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return [...projects]

  return projects.filter((project) => {
    const searchableText = [project.title, project.role, project.term, project.year, project.shortDescription, ...project.tools]
      .join(' ').toLocaleLowerCase()
    const numbers: string[] = [project.title, project.term, project.year].join(' ').match(/\d+/g) ?? []
    return terms.every((term) => /^\d+$/.test(term) ? numbers.includes(term) : searchableText.includes(term))
  })
}

export function pageForProject(projects: readonly Project[], selectedId: number) {
  const selectedIndex = Math.max(0, projects.findIndex((project) => project.id === selectedId))
  const page = Math.floor(selectedIndex / PROJECTS_PER_PAGE)
  return {
    page,
    pageCount: Math.ceil(projects.length / PROJECTS_PER_PAGE),
    visibleProjects: projects.slice(page * PROJECTS_PER_PAGE, (page + 1) * PROJECTS_PER_PAGE),
  }
}

export function validateProjectCatalog(projects: readonly Project[]) {
  if (projects.length === 0) throw new Error('Add at least one project in src/content.ts.')
  const ids = new Set<number>()
  for (const project of projects) {
    if (!Number.isSafeInteger(project.id) || project.id < 1) {
      throw new Error(`Project IDs must be positive whole numbers; found ${project.id}.`)
    }
    if (ids.has(project.id)) throw new Error(`Duplicate project ID: ${project.id}.`)
    if (!project.title.trim()) throw new Error(`Project ${project.id} needs a title.`)
    ids.add(project.id)
  }
}
