import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isSnowSeason } from '../src/shared/helpers/snowfall.ts'

test('snow falls only in December, January and February in local time', () => {
  for (let month = 0; month < 12; month++) {
    assert.equal(isSnowSeason(new Date(2026, month, 15)), [0, 1, 11].includes(month))
  }

  assert.equal(isSnowSeason(new Date(2026, 10, 30, 23, 59, 59)), false)
  assert.equal(isSnowSeason(new Date(2026, 11, 1)), true)
  assert.equal(isSnowSeason(new Date(2028, 1, 29, 23, 59, 59)), true)
  assert.equal(isSnowSeason(new Date(2028, 2, 1)), false)
})
