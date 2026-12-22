import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
let SQL: SqlJsStatic | null = null
let database: Database | null = null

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

export function executeQuery(query: string) {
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