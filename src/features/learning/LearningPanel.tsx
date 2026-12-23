
import { BookOpen, Lightbulb, Sparkles, Play } from 'lucide-react'

interface LearningPanelProps {
  query: string
  onLoadExercise: (query: string) => void
}

export default function LearningPanel({
  query,
  onLoadExercise,
}: LearningPanelProps) {
  const exercises = [
    {
      title: 'Select All Users',
      description: 'Retrieve all records from the users table.',
      sql: 'SELECT * FROM users;',
    },
    {
      title: 'Select Specific Columns',
      description: 'Retrieve only the id and name columns.',
      sql: 'SELECT id, name FROM users;',
    },
    {
      title: 'Filter Users',
      description: 'Find users with a specific name.',
      sql: "SELECT * FROM users WHERE name = 'Alice';",
    },
  ]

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

      <div className="learning-card">
        <span className="eyebrow">PRACTICE</span>
        <h3>SQL Exercises</h3>

        <p>Choose an exercise to load it into your SQL editor.</p>

        {exercises.map((exercise) => (
          <div className="exercise-item" key={exercise.title}>
            <h4>{exercise.title}</h4>

            <p>{exercise.description}</p>

            <button
              className="secondary-button"
              onClick={() => onLoadExercise(exercise.sql)}
            >
              <Play size={14} />
              Load Exercise
            </button>
          </div>
        ))}
      </div>

      <div className="learning-card">
        <span className="eyebrow">CURRENT QUERY</span>
        <h3>Your SQL Editor</h3>

        <div className="code-example">
          {query || 'No query entered yet.'}
        </div>
      </div>
    </aside>
  )
}
