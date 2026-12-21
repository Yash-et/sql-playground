
import { Play, RotateCcw, Save } from 'lucide-react'

export default function Workspace() {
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
            <button className="secondary-button" disabled>
              <RotateCcw size={15} /> Reset
            </button>
            <button className="run-button" disabled title="Available in the SQL engine milestone">
              <Play size={15} /> Run Query
            </button>
          </div>
        </div>

        <div className="editor-content">
          <div className="line-number">1</div>
          <pre><code><span className="sql-keyword">SELECT</span> * <span className="sql-keyword">FROM</span> users;</code></pre>
        </div>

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
