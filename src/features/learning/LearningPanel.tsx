
import { BookOpen, Lightbulb, Sparkles } from 'lucide-react'

export default function LearningPanel() {
  return (
    <aside className="learning-panel" id="learning">
      <div className="learning-heading">
        <div className="learning-icon">
          <BookOpen size={19} />
        </div>
        <div>
          <h2>Learning Space</h2>
          <p>Your SQL companion</p>
        </div>
      </div>

      <div className="learning-card">
        <div className="learning-card-icon">
          <Lightbulb size={18} />
        </div>

        <span className="eyebrow">QUICK TIP</span>
        <h3>Start with SELECT</h3>
        <p>
          SELECT is used to retrieve data from a database.
          It is one of the most fundamental SQL commands.
        </p>

        <div className="code-example">
          SELECT * FROM users;
        </div>
      </div>

      <div className="learning-card learning-welcome">
        <Sparkles size={19} />
        <h3>Learn by doing</h3>
        <p>
          Experiment with queries, explore database concepts
          and build your SQL skills one step at a time.
        </p>
      </div>
    </aside>
  )
}
