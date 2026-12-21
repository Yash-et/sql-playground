
import { ChevronDown, Database, FileCode2, Plus, Table2 } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        <span>EXPLORER</span>
        <button className="icon-button small" aria-label="Add database">
          <Plus size={16} />
        </button>
      </div>

      <div className="explorer-section">
        <div className="explorer-title">
          <ChevronDown size={15} />
          <Database size={16} />
          <span>My Workspace</span>
        </div>

        <div className="explorer-item selected">
          <Table2 size={16} />
          <span>Tables</span>
        </div>

        <div className="explorer-item">
          <FileCode2 size={16} />
          <span>SQL Examples</span>
        </div>
      </div>

      <div className="sidebar-footer">
        <span className="status-dot" />
        Local workspace
      </div>
    </aside>
  )
}
