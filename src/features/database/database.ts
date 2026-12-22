import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
let SQL: SqlJsStatic | null = null
let database: Database | null = null
export type SQLValue = string | number | null | Uint8Array

export interface QueryResult {
  columns: string[]
  values: SQLValue[][]
}
export async function initializeDatabase(): Promise<void> {
  if (database) return

  SQL ??= await initSqlJs({
  locateFile: (file) => {
    if (import.meta.env.MODE === 'test') {
      const nodeProcess = (
        globalThis as unknown as {
          process?: { cwd: () => string }
        }
      ).process

      if (!nodeProcess) {
        throw new Error('Unable to resolve SQLite WASM path.')
      }

      return `${nodeProcess.cwd().replace(/\\/g, '/')}/node_modules/sql.js/dist/${file}`
    }

    return wasmUrl
  },
})
      
  database = new SQL.Database()

  database.run(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      age INTEGER
    );

    INSERT INTO users (name, email, age) VALUES
      ('Alice', 'alice@example.com', 24),
      ('Bob', 'bob@example.com', 29),
      ('Charlie', 'charlie@example.com', 32);
  `)
}

export function executeQuery(query: string): QueryResult[] {
  if (!database) {
    throw new Error('Database has not been initialized.')
  }

  const result = database.exec(query)
  // Return column names even when SELECT produces no rows.
  if (result.length === 0 && /^\s*SELECT\b/i.test(query)) {
    const tableMatch = query.match(/\bFROM\s+(\w+)/i)

    if (tableMatch) {
      const tableInfo = database.exec(
        `PRAGMA table_info("${tableMatch[1]}")`,
      )

      const columns = tableInfo[0]?.values.map(
        (row) => String(row[1]),
      ) ?? []

      return [{ columns, values: [] }]
    }
  }
  //return database.exec(query)
  return result
}

export function closeDatabase(): void {
  database?.close()
  database = null
}

export interface DatabaseTable {
  name: string
  type: string
}

export function getDatabaseTables(): DatabaseTable[] {
  if (!database) {
    throw new Error('Database has not been initialized.')
  }

  const result = database.exec(`
    SELECT name, type
    FROM sqlite_master
    WHERE type = 'table'
      AND name NOT LIKE 'sqlite_%'
    ORDER BY name;
  `)

  return (result[0]?.values ?? []).map((row) => ({
    name: String(row[0]),
    type: String(row[1]),
  }))
}

export interface TableColumn {
  name: string
  type: string
  notNull: boolean
  defaultValue: string | number | null
  primaryKey: boolean
}

export function getTableSchema(tableName: string): TableColumn[] {
  if (!database) {
    throw new Error('Database has not been initialized.')
  }

  const escapedName = tableName.replace(/"/g, '""')

  const result = database.exec(
    `PRAGMA table_info("${escapedName}")`,
  )

  return (result[0]?.values ?? []).map((row) => ({
    name: String(row[1]),
    type: String(row[2]),
    notNull: Boolean(row[3]),
    defaultValue: 
      row[4] === null
        ? null
        : !isNaN(Number(row[4]))
          ? Number(row[4])
          : String(row[4]),
    primaryKey: Boolean(row[5]),
  }))
}