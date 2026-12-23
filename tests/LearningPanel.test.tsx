import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import LearningPanel from '../src/features/learning/LearningPanel'
import { lessons } from '../src/features/learning/lessons'
afterEach(() => {
  cleanup()
})

describe('LearningPanel', () => {
  it('renders the lesson catalogue', () => {
    render(
      <LearningPanel
        query="SELECT * FROM users;"
        onLoadExercise={vi.fn()}
      />,
    )

    expect(screen.getByText('Learning Space')).toBeInTheDocument()
    expect(screen.getByText('YOUR PROGRESS')).toBeInTheDocument()
    expect(screen.getByLabelText('Choose a lesson')).toBeInTheDocument()

    expect(
      screen.getByText(`0 / ${lessons.length} exercises completed`),
    ).toBeInTheDocument()
  })

  it('loads the selected exercise into the editor', () => {
    const onLoadExercise = vi.fn()

    render(
      <LearningPanel
        query="SELECT * FROM users;"
        onLoadExercise={onLoadExercise}
      />,
    )

    fireEvent.change(screen.getByLabelText('Choose a lesson'), {
      target: { value: 'where' },
    })

    fireEvent.click(
      screen.getByRole('button', { name: 'Load Exercise' }),
    )

    expect(onLoadExercise).toHaveBeenCalledWith(
      lessons.find((lesson) => lesson.id === 'where')?.starterSql,
    )
  })

  it('shows incorrect-answer feedback', () => {
    render(
      <LearningPanel
        query="SELECT * FROM users;"
        onLoadExercise={vi.fn()}
      />,
    )

    fireEvent.change(screen.getByLabelText('Choose a lesson'), {
      target: { value: 'where' },
    })

    fireEvent.click(
      screen.getByRole('button', { name: 'Check Answer' }),
    )

    expect(
      screen.getByText(
        'Not quite. Review the instruction and try again.',
      ),
    ).toBeInTheDocument()
  })

  it('accepts a correct answer and updates progress', () => {
    const lesson = lessons.find((item) => item.id === 'where')

    expect(lesson).toBeDefined()

    render(
      <LearningPanel
        query={lesson!.expectedSql}
        onLoadExercise={vi.fn()}
      />,
    )

    fireEvent.change(screen.getByLabelText('Choose a lesson'), {
      target: { value: 'where' },
    })

    fireEvent.click(
      screen.getByRole('button', { name: 'Check Answer' }),
    )

    expect(
      screen.getByText('Correct! Exercise completed.'),
    ).toBeInTheDocument()

    expect(
      screen.getByText(`1 / ${lessons.length} exercises completed`),
    ).toBeInTheDocument()
  })

  it('does not double-count a completed exercise', () => {
    const lesson = lessons.find((item) => item.id === 'select')

    expect(lesson).toBeDefined()

    render(
      <LearningPanel
        query={lesson!.expectedSql}
        onLoadExercise={vi.fn()}
      />,
    )

    const checkButton = screen.getByRole('button', {
      name: 'Check Answer',
    })

    fireEvent.click(checkButton)

    expect(
      screen.getByText(`1 / ${lessons.length} exercises completed`),
    ).toBeInTheDocument()

    expect(checkButton).toBeDisabled()
  })
  
  it('normalizes whitespace and trailing semicolons when checking answers', () => {
    const lesson = lessons.find((item) => item.id === 'select')

    expect(lesson).toBeDefined()

    const query = lesson!.expectedSql
        .replace(/\s+/g, '   ')
        .replace(/;+\s*$/, ' ;;; ')

    render(
        <LearningPanel
        query={query}
        onLoadExercise={vi.fn()}
        />,
    )

    fireEvent.click(
        screen.getByRole('button', {
        name: 'Check Answer',
        }),
    )

    expect(
        screen.getByText('Correct! Exercise completed.'),
    ).toBeInTheDocument()
    })
})