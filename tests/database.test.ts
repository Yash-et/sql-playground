
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { mockDatabase, mockInitSqlJs } = vi.hoisted(() => {
  const database = {
    run: vi.fn(),
    exec: vi.fn(),
    close: vi.fn(),
  }

  return {
    mockDatabase: database,
    mockInitSqlJs: vi.fn(),
  }
})

vi.mock('sql.js', () => ({
  default: mockInitSqlJs,
}))

import {
  closeDatabase,
  executeQuery,
  initializeDatabase,
} from '../src/features/database/database'

describe('Database engine', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    mockInitSqlJs.mockResolvedValue({
        Database: vi.fn(function () {
        return mockDatabase
        }),
    })
})

  afterEach(() => {
    closeDatabase()
  })

  it('throws when executing a query before initialization', () => {
    expect(() => executeQuery('SELECT 1')).toThrow(
      'Database has not been initialized.',
    )
  })

  it('initializes the SQLite database', async () => {
    await initializeDatabase()

    expect(mockInitSqlJs).toHaveBeenCalledOnce()
    expect(mockDatabase.run).toHaveBeenCalledOnce()
  })

  it('does not initialize the database more than once', async () => {
    await initializeDatabase()
    const initializationCalls = mockInitSqlJs.mock.calls.length
    await initializeDatabase()

    expect(mockInitSqlJs).toHaveBeenCalledTimes(initializationCalls)
    expect(mockDatabase.run).toHaveBeenCalledOnce()
  })

  it('executes SQL queries', async () => {
    const expectedResult = [
      {
        columns: ['id'],
        values: [[1]],
      },
    ]

    mockDatabase.exec.mockReturnValue(expectedResult)

    await initializeDatabase()

    expect(executeQuery('SELECT 1')).toEqual(expectedResult)
    expect(mockDatabase.exec).toHaveBeenCalledWith('SELECT 1')
  })

  it('closes the database', async () => {
    await initializeDatabase()

    closeDatabase()

    expect(mockDatabase.close).toHaveBeenCalledOnce()
    expect(() => executeQuery('SELECT 1')).toThrow(
      'Database has not been initialized.',
    )
  })
})
