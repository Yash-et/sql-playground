
import { useState } from 'react'
import AppHeader from './components/layout/AppHeader'
import Sidebar from './components/navigation/Sidebar'
import Workspace from './features/workspace/Workspace'
import LearningPanel from './features/learning/LearningPanel'
import './App.css'

function App() {
  const [query, setQuery] = useState('SELECT * FROM users;')

  return (
    <div className="app">
      <AppHeader />

      <div className="app-layout">
        <Sidebar />

        <Workspace
          query={query}
          onQueryChange={setQuery}
        />

        <LearningPanel
          query={query}
          onLoadExercise={setQuery}
        />
      </div>
    </div>
  )
}

export default App
