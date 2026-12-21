import { portfolio, projects } from '../src/content.ts'
import { validateProjectCatalog } from '../src/projectCatalog.ts'

validateProjectCatalog(projects)

for (const field of ['githubUrl', 'linkedinUrl']) {
  const value = portfolio[field]
  if (!value) continue
  try {
    if (new URL(value).protocol !== 'https:') throw new Error('Use https://')
  } catch {
    throw new Error(`${field} must be a full https:// URL.`)
  }
}

console.log(`Content checks passed (${projects.length} projects).`)
