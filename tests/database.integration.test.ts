import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  initializeDatabase,
  getDatabaseTables,
  getTableSchema,
  executeQuery,
  closeDatabase,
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

  describe('Database table discovery', () => {
    beforeEach(async () => {
      await initializeDatabase()
    })

    afterEach(() => {
      closeDatabase()
    })

    it('returns the users table', () => {
      const tables = getDatabaseTables()

      expect(tables).toContainEqual({
        name: 'users',
        type: 'table',
      })
    })

    it('returns table names and types', () => {
      const tables = getDatabaseTables()

      expect(tables.length).toBeGreaterThan(0)

      tables.forEach((table) => {
        expect(table.name).toEqual(expect.any(String))
        expect(table.type).toBe('table')
      })
    })

    it('excludes SQLite internal tables', () => {
      const tables = getDatabaseTables()

      expect(
        tables.every((table) => !table.name.startsWith('sqlite_')),
      ).toBe(true)
    })

    it('discovers newly created tables', () => {
      executeQuery(`
        CREATE TABLE products (
          id INTEGER PRIMARY KEY,
          name TEXT NOT NULL
        );
      `)

      const tables = getDatabaseTables()

      expect(tables).toContainEqual({
        name: 'products',
        type: 'table',
      })
    })
  })

  describe('Table schema inspection', () => {
    beforeEach(async () => {
      await initializeDatabase()
    })

    afterEach(() => {
      closeDatabase()
    })

    it('returns the users table schema', () => {
      const schema = getTableSchema('users')

      expect(schema).toHaveLength(4)

      expect(schema[0]).toEqual({
        name: 'id',
        type: 'INTEGER',
        notNull: false,
        defaultValue: null,
        primaryKey: true,
      })

      expect(schema[1]).toEqual({
        name: 'name',
        type: 'TEXT',
        notNull: true,
        defaultValue: null,
        primaryKey: false,
      })
    })

    it('returns all expected column names', () => {
      const schema = getTableSchema('users')

      expect(schema.map((column) => column.name)).toEqual([
        'id',
        'name',
        'email',
        'age',
      ])
    })

    it('detects column constraints', () => {
      const schema = getTableSchema('users')

      expect(
        schema.find((column) => column.name === 'name')?.notNull,
      ).toBe(true)

      expect(
        schema.find((column) => column.name === 'email')?.notNull,
      ).toBe(true)

      expect(
        schema.find((column) => column.name === 'id')?.primaryKey,
      ).toBe(true)
    })

    it('inspects dynamically created table schemas', () => {
      executeQuery(`
        CREATE TABLE products (
          id INTEGER PRIMARY KEY,
          name TEXT NOT NULL,
          price REAL DEFAULT 0
        );
      `)

      const schema = getTableSchema('products')

      expect(schema.map((column) => column.name)).toEqual([
        'id',
        'name',
        'price',
      ])

      expect(schema[1].notNull).toBe(true)
      expect(schema[2].defaultValue).toBe(0)
    })

    it('returns an empty array for an unknown table', () => {
      expect(getTableSchema('nonexistent_table')).toEqual([])
    })
  })
})
