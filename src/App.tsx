
import AppHeader from './components/layout/AppHeader'
import Sidebar from './components/navigation/Sidebar'
import Workspace from './features/workspace/Workspace'
import LearningPanel from './features/learning/LearningPanel'
import './App.css'

function App() {
  return (
    <div className="app">
      <AppHeader />

      <div className="app-layout">
        <Sidebar />
        <Workspace />
        <LearningPanel />
      </div>
    </div>
  )
}

export default App
