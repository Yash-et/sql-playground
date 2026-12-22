
import { afterEach, describe, expect, it } from 'vitest'
import {
  closeDatabase,
  executeQuery,
  initializeDatabase,
} from '../src/features/database/database'

describe('SQLite integration', () => {
  afterEach(() => {
    closeDatabase()
  })

  it('executes a SELECT query against the sample users table', async () => {
    await initializeDatabase()

    const result = executeQuery('SELECT * FROM users ORDER BY id')

    expect(result).toHaveLength(1)
    expect(result[0].columns).toEqual(['id', 'name', 'email', 'age'])
    expect(result[0].values).toHaveLength(3)
    expect(result[0].values[0]).toEqual([
      1,
      'Alice',
      'alice@example.com',
      24,
    ])
  })

  it('executes an INSERT query', async () => {
    await initializeDatabase()

    executeQuery(
      "INSERT INTO users (name, email, age) VALUES ('David', 'david@example.com', 27)",
    )

    const result = executeQuery(
      "SELECT name FROM users WHERE email = 'david@example.com'",
    )

    expect(result[0].values).toEqual([['David']])
  })

  it('returns an empty result for a query with no matching rows', async () => {
    await initializeDatabase()

    const result = executeQuery(
      "SELECT * FROM users WHERE name = 'Nobody'",
    )

    expect(result).toEqual([
      {
        columns: ['id', 'name', 'email', 'age'],
        values: [],
      },
    ])
  })

  it('throws for invalid SQL', async () => {
    await initializeDatabase()

    expect(() => executeQuery('SELEC * FORM users')).toThrow()
  })
})
