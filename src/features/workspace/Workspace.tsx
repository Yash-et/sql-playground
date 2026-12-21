
import { lazy, Suspense, useState } from 'react'
import { Play, RotateCcw, Save } from 'lucide-react'

const SQLEditor = lazy(() => import('../editor/SQLEditor'))

const INITIAL_SQL = 'SELECT * FROM users;'

export default function Workspace() {
  const [query, setQuery] = useState(INITIAL_SQL)

  const handleReset = () => {
    setQuery(INITIAL_SQL)
  }

  return (
    <main className="workspace" id="workspace">
      <div className="workspace-heading">
        <div>
          <span className="eyebrow">WORKSPACE</span>
          <h1>SQL Editor</h1>
          <p>Write, explore and experiment with SQL.</p>
        </div>

        <span className="engine-label">SQLite · Local</span>
      </div>

      <section className="editor-card">
        <div className="editor-toolbar">
          <span className="editor-tab">query.sql</span>

          <div className="toolbar-actions">
            <button className="secondary-button" disabled>
              <Save size={15} /> Save
            </button>

            <button
              className="secondary-button"
              onClick={handleReset}
              disabled={query === INITIAL_SQL}
            >
              <RotateCcw size={15} /> Reset
            </button>

            <button
              className="run-button"
              disabled
              title="Available in the SQL engine milestone"
            >
              <Play size={15} /> Run Query
            </button>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="sql-editor" style={{ minHeight: '190px' }}>
              Loading SQL editor...
            </div>
          }
        >
          <SQLEditor value={query} onChange={setQuery} />
        </Suspense>

        <div className="editor-footer">
          <span>SQL</span>
          <span>Execution engine coming soon</span>
        </div>
      </section>

      <section className="results-card">
        <div className="results-heading">
          <h2>Query Results</h2>
          <span className="results-placeholder">No results yet</span>
        </div>

        <div className="empty-results">
          <div className="empty-icon">
            <Play size={20} />
          </div>
          <strong>Ready when you are</strong>
          <p>Your query results will appear here.</p>
        </div>
      </section>
    </main>
  )
}
