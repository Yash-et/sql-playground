
import 'fake-indexeddb/auto'

import { beforeEach, describe, expect, it } from 'vitest'
import {
  deleteSavedQuery,
  getSavedQueries,
  loadLearningProgress,
  loadWorkspaceQuery,
  saveLearningProgress,
  saveQuery,
  saveWorkspaceQuery,
} from '../src/features/persistence/storage'

describe('IndexedDB storage', () => {
  beforeEach(async () => {
    const queries = await getSavedQueries()

    await Promise.all(
      queries.map((query) => deleteSavedQuery(query.id)),
    )

    await saveWorkspaceQuery('')
    await saveLearningProgress([])
  })

  it('saves and retrieves a query', async () => {
    const saved = await saveQuery(
      'My first query',
      'SELECT * FROM users;',
    )

    const queries = await getSavedQueries()

    expect(queries).toHaveLength(1)
    expect(queries[0]).toMatchObject({
      id: saved.id,
      name: 'My first query',
      query: 'SELECT * FROM users;',
    })
  })

  it('returns saved queries in newest-first order', async () => {
    const first = await saveQuery('First', 'SELECT 1;')
    const second = await saveQuery('Second', 'SELECT 2;')

    const queries = await getSavedQueries()

    expect(queries.map((query) => query.id)).toEqual([
      second.id,
      first.id,
    ])
  })

  it('deletes a saved query', async () => {
    const saved = await saveQuery('Temporary', 'SELECT 1;')

    await deleteSavedQuery(saved.id)

    expect(await getSavedQueries()).toHaveLength(0)
  })

  it('persists and restores workspace query', async () => {
    await saveWorkspaceQuery('SELECT name FROM users;')

    expect(await loadWorkspaceQuery()).toBe(
      'SELECT name FROM users;',
    )
  })

  it('returns null when no workspace query exists', async () => {
    expect(await loadWorkspaceQuery()).toBe('')
  })

  it('persists and restores learning progress', async () => {
    const completed = ['select', 'where', 'order-by']

    await saveLearningProgress(completed)

    expect(await loadLearningProgress()).toEqual(completed)
  })

  it('returns empty progress when none exists', async () => {
    expect(await loadLearningProgress()).toEqual([])
  })
})
