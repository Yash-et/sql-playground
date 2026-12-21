
import { BookOpen, Code2, Settings2 } from 'lucide-react'

export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon">
          <Code2 size={21} />
        </div>
        <span>SQL<span className="brand-accent">Playground</span></span>
      </div>

      <nav className="header-nav">
        <a href="#workspace" className="nav-link active">
          <Code2 size={16} /> Playground
        </a>
        <a href="#learning" className="nav-link">
          <BookOpen size={16} /> Learn
        </a>
      </nav>

      <button className="icon-button" aria-label="Settings">
        <Settings2 size={19} />
      </button>
    </header>
  )
}
