
import { useState } from 'react'
import {
  getDatabaseTables,
  getTableSchema,
  type TableColumn,
} from './database'

interface DatabaseExplorerProps {
  refreshKey: number
}

export default function DatabaseExplorer({
  refreshKey,
}: DatabaseExplorerProps) {
  const [selectedTable, setSelectedTable] = useState('')

  // Recalculate whenever the parent increments refreshKey.
  void refreshKey

  const tables = (() => {
    try {
      return getDatabaseTables()
    } catch {
      return []
    }
  })()

  const activeTable = tables.some(
    (table) => table.name === selectedTable,
  )
    ? selectedTable
    : tables[0]?.name ?? ''

  const schema: TableColumn[] = (() => {
    if (!activeTable) return []

    try {
      return getTableSchema(activeTable)
    } catch {
      return []
    }
  })()

  return (
    <section className="database-explorer">
      <div className="explorer-heading">
        <h2>Database Explorer</h2>
        <span>{tables.length} tables</span>
      </div>

      <div className="explorer-content">
        <aside className="table-list">
          <h3>Tables</h3>

          {tables.length === 0 ? (
            <p>No tables available.</p>
          ) : (
            <ul>
              {tables.map((table) => (
                <li key={table.name}>
                  <button
                    type="button"
                    className={
                      activeTable === table.name ? 'selected' : ''
                    }
                    onClick={() => setSelectedTable(table.name)}
                  >
                    {table.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <div className="schema-panel">
          <h3>
            {activeTable
              ? `Schema: ${activeTable}`
              : 'Select a table'}
          </h3>

          {schema.length > 0 ? (
            <div className="schema-table-wrapper">
              <table className="schema-table">
                <thead>
                  <tr>
                    <th>Column</th>
                    <th>Type</th>
                    <th>Not Null</th>
                    <th>Primary Key</th>
                    <th>Default</th>
                  </tr>
                </thead>
                <tbody>
                  {schema.map((column) => (
                    <tr key={column.name}>
                      <td>{column.name}</td>
                      <td>{column.type || '—'}</td>
                      <td>{column.notNull ? 'Yes' : 'No'}</td>
                      <td>{column.primaryKey ? 'Yes' : 'No'}</td>
                      <td>
                        {column.defaultValue === null
                          ? '—'
                          : String(column.defaultValue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>Select a table to inspect its columns.</p>
          )}
        </div>
      </div>
    </section>
  )
}
