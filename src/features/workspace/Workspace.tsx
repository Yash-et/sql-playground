
import {
  loadWorkspaceQuery,
  saveWorkspaceQuery,
  deleteSavedQuery,
  getSavedQueries,
  saveQuery,
  type SavedQuery,
} from '../persistence/storage'

import { formatSQLValue } from '../database/formatResult'
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useState,
} from 'react'
import { Play, RotateCcw, Save } from 'lucide-react'
import {
  executeQuery,
  initializeDatabase,
  type QueryResult,
} from '../database/database'
import DatabaseExplorer from '../database/DatabaseExplorer'

const SQLEditor = lazy(() => import('../editor/SQLEditor'))

const INITIAL_SQL = 'SELECT * FROM users;'

interface WorkspaceProps {
  query?: string
  onQueryChange?: (query: string) => void
}

export default function Workspace({
  query,
  onQueryChange,
}: WorkspaceProps) {
  const [internalQuery, setInternalQuery] = useState(INITIAL_SQL)
  const [isWorkspaceLoaded, setIsWorkspaceLoaded] = useState(false)

  const currentQuery = query ?? internalQuery

  const [savedQueries, setSavedQueries] = useState<SavedQuery[]>([])
  const [saveName, setSaveName] = useState('')
  const [selectedSavedQueryId, setSelectedSavedQueryId] = useState('')
  const [storageMessage, setStorageMessage] = useState('')

  const [results, setResults] = useState<QueryResult[]>([])
  const [error, setError] = useState('')
  const [isReady, setIsReady] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [databaseRefreshKey, setDatabaseRefreshKey] = useState(0)

  const handleQueryChange = useCallback(
    (newQuery: string) => {
      if (query === undefined) {
        setInternalQuery(newQuery)
      }

      onQueryChange?.(newQuery)
    },
    [query, onQueryChange],
  )

  // Restore workspace query once on mount.
  useEffect(() => {
    let active = true

    const restoreQuery = async () => {
      try {
        const savedQuery = await loadWorkspaceQuery()

        if (!active) return

        if (savedQuery !== null) {
          handleQueryChange(savedQuery)
        }
      } catch (err) {
        console.error('Failed to restore workspace query:', err)
      } finally {
        if (active) {
          setIsWorkspaceLoaded(true)
        }
      }
    }

    void restoreQuery()

    return () => {
      active = false
    }
    // Restore only once when Workspace mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Automatically save workspace query with a 500ms debounce.
  useEffect(() => {
    if (!isWorkspaceLoaded) return

    const timeoutId = window.setTimeout(() => {
      void saveWorkspaceQuery(currentQuery).catch((err) => {
        console.error('Failed to save workspace query:', err)
      })
    }, 500)

    return () => window.clearTimeout(timeoutId)
  }, [currentQuery, isWorkspaceLoaded])

  // Load saved queries.
  useEffect(() => {
    let active = true

    getSavedQueries()
      .then((queries) => {
        if (active) {
          setSavedQueries(queries)
        }
      })
      .catch((err: unknown) => {
        console.error('Saved queries could not be loaded:', err)
      })

    return () => {
      active = false
    }
  }, [])

  // Initialize SQLite database.
  useEffect(() => {
    let active = true

    initializeDatabase()
      .then(() => {
        if (active) setIsReady(true)
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Database initialization failed.',
          )
        }
      })

    return () => {
      active = false
    }
  }, [])

  const handleReset = () => {
    handleQueryChange(INITIAL_SQL)
    setResults([])
    setError('')
  }

  const handleRunQuery = () => {
    if (!isReady || isRunning || !currentQuery.trim()) return

    setIsRunning(true)
    setError('')

    try {
      const output = executeQuery(currentQuery)
      setResults(output)
      setDatabaseRefreshKey((current) => current + 1)
    } catch (err) {
      setResults([])
      setError(
        err instanceof Error
          ? err.message
          : 'Query execution failed.',
      )
    } finally {
      setIsRunning(false)
    }
  }

  // Save a named query.
  const handleSaveQuery = async () => {
    if (!saveName.trim() || !currentQuery.trim()) {
      setStorageMessage('Enter a name and a valid SQL query.')
      return
    }

    try {
      await saveQuery(saveName, currentQuery)

      const queries = await getSavedQueries()

      setSavedQueries(queries)
      setSaveName('')
      setStorageMessage('Query saved successfully.')
    } catch (err) {
      console.error('Query could not be saved:', err)
      setStorageMessage('Unable to save query.')
    }
  }

  // Load a saved query.
  const handleLoadSavedQuery = () => {
    const selected = savedQueries.find(
      (item) => item.id === selectedSavedQueryId,
    )

    if (!selected) return

    handleQueryChange(selected.query)
    setStorageMessage(`Loaded "${selected.name}".`)
  }

  // Delete a saved query.
  const handleDeleteSavedQuery = async () => {
    if (!selectedSavedQueryId) return

    try {
      await deleteSavedQuery(selectedSavedQueryId)

      const queries = await getSavedQueries()

      setSavedQueries(queries)
      setSelectedSavedQueryId('')
      setStorageMessage('Saved query deleted.')
    } catch (err) {
      console.error('Query could not be deleted:', err)
      setStorageMessage('Unable to delete query.')
    }
  }

  const rowCount = results.reduce(
    (total, result) => total + result.values.length,
    0,
  )

  return (
    <main className="workspace" id="workspace">
      <div className="workspace-heading">
        <div>
          <span className="eyebrow">WORKSPACE</span>
          <h1>SQL Editor</h1>
          <p>Write, explore and experiment with SQL.</p>
        </div>

        <span className="engine-label">
          SQLite · {isReady ? 'Ready' : 'Initializing'}
        </span>
      </div>

      <section className="editor-card">
        <div className="editor-toolbar">
          <span className="editor-tab">query.sql</span>

          <div className="toolbar-actions">
            <input
              aria-label="Saved query name"
              placeholder="Query name"
              value={saveName}
              onChange={(event) => setSaveName(event.target.value)}
            />

            <button
              type="button"
              className="secondary-button"
              onClick={handleSaveQuery}
              disabled={!saveName.trim() || !currentQuery.trim()}
            >
              <Save size={15} /> Save
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={handleReset}
              disabled={currentQuery === INITIAL_SQL}
            >
              <RotateCcw size={15} /> Reset
            </button>

            <button
              type="button"
              className="run-button"
              onClick={handleRunQuery}
              disabled={
                !isReady ||
                isRunning ||
                !currentQuery.trim()
              }
              title={
                !isReady
                  ? 'Database is initializing'
                  : 'Execute SQL query'
              }
            >
              <Play size={15} />
              {isRunning ? 'Running...' : 'Run Query'}
            </button>
          </div>
        </div>

        <div className="saved-query-controls">
          <select
            aria-label="Saved queries"
            value={selectedSavedQueryId}
            onChange={(event) =>
              setSelectedSavedQueryId(event.target.value)
            }
          >
            <option value="">Choose a saved query</option>

            {savedQueries.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleLoadSavedQuery}
            disabled={!selectedSavedQueryId}
          >
            Load
          </button>

          <button
            type="button"
            onClick={handleDeleteSavedQuery}
            disabled={!selectedSavedQueryId}
          >
            Delete
          </button>
        </div>

        {storageMessage && (
          <p role="status">{storageMessage}</p>
        )}

        <Suspense
          fallback={
            <div
              className="sql-editor"
              style={{ minHeight: '190px' }}
            >
              Loading SQL editor...
            </div>
          }
        >
          <SQLEditor
            value={currentQuery}
            onChange={handleQueryChange}
          />
        </Suspense>

        <div className="editor-footer">
          <span>SQL</span>
          <span>
            {isReady
              ? 'SQLite engine ready'
              : 'Initializing SQLite...'}
          </span>
        </div>
      </section>

      {isReady && (
        <DatabaseExplorer refreshKey={databaseRefreshKey} />
      )}

      <section className="results-card">
        <div className="results-heading">
          <h2>Query Results</h2>

          <span className="results-placeholder">
            {error ? 'Execution failed' : `${rowCount} rows`}
          </span>
        </div>

        {error ? (
          <div className="empty-results">
            <strong>Query Error</strong>
            <p>{error}</p>
          </div>
        ) : results.length > 0 ? (
          <div className="results-table-wrapper">
            {results.map((result, resultIndex) => (
              <table
                className="results-table"
                key={resultIndex}
              >
                <thead>
                  <tr>
                    {result.columns.map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {result.values.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((value, columnIndex) => (
                        <td key={columnIndex}>
                          {formatSQLValue(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <div className="empty-icon">
              <Play size={20} />
            </div>

            <strong>Ready when you are</strong>
            <p>Run a query to see its results here.</p>
          </div>
        )}
      </section>
    </main>
  )
}
