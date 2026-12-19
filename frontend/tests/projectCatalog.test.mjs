import assert from 'node:assert/strict'
import test from 'node:test'
import { pageForProject, searchProjects, validateProjectCatalog } from '../src/projectCatalog.ts'

const makeProject = (id) => ({
  id,
  title: `Project title ${id}`,
  role: 'Developer',
  term: '2026',
  year: '2026',
  shortDescription: 'A portfolio project',
  tools: id === 8 ? ['PostgreSQL'] : ['React'],
})

test('a deep link to a later project opens the page containing it', () => {
  const projects = Array.from({ length: 14 }, (_, index) => makeProject(index + 1))
  const result = pageForProject(projects, 8)
  assert.equal(result.page, 1)
  assert.equal(result.pageCount, 3)
  assert.deepEqual(result.visibleProjects.map((project) => project.id), [7, 8, 9, 10, 11, 12])
})

test('search can find a project by title or tool', () => {
  const projects = [makeProject(1), makeProject(2), makeProject(8)]
  assert.deepEqual(searchProjects(projects, 'POSTGRESQL').map((project) => project.id), [8])
  assert.deepEqual(searchProjects(projects, 'project 1').map((project) => project.id), [1])
  assert.deepEqual(searchProjects(projects, 'project 2').map((project) => project.id), [2])
  assert.deepEqual(searchProjects(projects, 'project 8 postgres').map((project) => project.id), [8])
})

test('duplicate IDs fail before publishing because they break project links', () => {
  assert.throws(() => validateProjectCatalog([makeProject(1), makeProject(1)]), /Duplicate project ID/)
})
