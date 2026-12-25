import assert from 'node:assert/strict'
import { test } from 'node:test'

import { PROJECTS_LIST } from '../src/shared/constants/project-list.ts'
import en from '../src/shared/i18n/locales/en.json' with { type: 'json' }
import ru from '../src/shared/i18n/locales/ru.json' with { type: 'json' }

test('project navigation has unique anchors and localized labels in card order', () => {
  const urls = PROJECTS_LIST.map(project => project.url)
  assert.equal(new Set(urls).size, urls.length)

  const years = PROJECTS_LIST.map(project => project.year)
  assert.deepEqual(
    years,
    years.toSorted((a, b) => a - b)
  )

  for (const project of PROJECTS_LIST) {
    for (const dictionary of [en, ru]) {
      assert.ok(dictionary[project.shortNameKey ?? project.nameKey])
      assert.ok(dictionary[project.monthKey])
    }
  }
})
