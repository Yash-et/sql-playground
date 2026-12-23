
import { useEffect, useState } from 'react'
import { BookOpen, Lightbulb, Sparkles } from 'lucide-react'
import { lessons } from './lessons'

import {
  loadLearningProgress,
  saveLearningProgress,
} from '../persistence/storage'
interface LearningPanelProps {
  query: string
  onLoadExercise: (sql: string) => void
}

function normalizeSql(sql: string = ''): string {
  return sql
    .trim()
    .replace(/\s*;+\s*$/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([(),=<>])\s*/g, '$1')
    .toLowerCase()
}

export default function LearningPanel({
  query,
  onLoadExercise,
}: LearningPanelProps) {
  const [selectedLessonId, setSelectedLessonId] = useState(
    lessons[0]?.id ?? '',
  )

  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [progressLoaded, setProgressLoaded] = useState(false)

  useEffect(() => {
    let active = true

    loadLearningProgress()
      .then((savedIds) => {
        if (active) {
          setCompletedLessons(savedIds)
          setProgressLoaded(true)
        }
      })
      .catch((error: unknown) => {
        console.error('Learning progress restoration failed:', error)

        if (active) {
          setProgressLoaded(true)
        }
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!progressLoaded) return

    void saveLearningProgress(completedLessons).catch((error: unknown) => {
      console.error('Learning progress could not be saved:', error)
    })
  }, [completedLessons, progressLoaded])
  const [feedback, setFeedback] = useState('')

  const selectedLesson = lessons.find(
    (lesson) => lesson.id === selectedLessonId,
  )

  const isCompleted = completedLessons.includes(selectedLessonId)

  const progress = lessons.length
    ? (completedLessons.length / lessons.length) * 100
    : 0

  const handleLessonChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setSelectedLessonId(event.target.value)
    setFeedback('')
  }

  const handleLoadExercise = () => {
    if (!selectedLesson) return

    onLoadExercise(selectedLesson.starterSql)
    setFeedback('')
  }

  const handleCheckAnswer = () => {
    if (!selectedLesson) return

    const expectedAnswer = normalizeSql(selectedLesson.expectedSql)
    const userAnswer = normalizeSql(query)

    if (userAnswer === expectedAnswer) {
      setCompletedLessons((previous) =>
        previous.includes(selectedLesson.id)
          ? previous
          : [...previous, selectedLesson.id],
      )

      setFeedback('Correct! Exercise completed.')
    } else {
      setFeedback('Not quite. Review the instruction and try again.')
    }
  }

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
        <span className="eyebrow">YOUR PROGRESS</span>

        <h3>
          {completedLessons.length} / {lessons.length} exercises completed
        </h3>

        <div
          className="learning-progress-track"
          role="progressbar"
          aria-label="Learning progress"
          aria-valuemin={0}
          aria-valuemax={lessons.length}
          aria-valuenow={completedLessons.length}
        >
          <div
            className="learning-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="learning-card">
        <span className="eyebrow">SQL LESSONS</span>

        <label htmlFor="lesson-select">Choose a lesson</label>

        <select
          id="lesson-select"
          value={selectedLessonId}
          onChange={handleLessonChange}
        >
          {lessons.map((lesson) => (
            <option key={lesson.id} value={lesson.id}>
              {lesson.title} — {lesson.description}
            </option>
          ))}
        </select>

        {selectedLesson && (
          <>
            <h3>{selectedLesson.title}</h3>

            <p>{selectedLesson.description}</p>

            <div className="learning-exercise">
              <span className="eyebrow">YOUR EXERCISE</span>
              <p>{selectedLesson.instruction}</p>
            </div>

            <div className="learning-tip">
              <Lightbulb size={18} />

              <div>
                <strong>Quick tip</strong>
                <p>{selectedLesson.tip}</p>
              </div>
            </div>

            <div className="learning-actions">
              <button
                type="button"
                onClick={handleLoadExercise}
              >
                Load Exercise
              </button>

              <button
                type="button"
                onClick={handleCheckAnswer}
                disabled={isCompleted}
              >
                Check Answer
              </button>
            </div>

            {feedback && (
              <p role="status" aria-live="polite">
                {feedback}
              </p>
            )}
          </>
        )}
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
