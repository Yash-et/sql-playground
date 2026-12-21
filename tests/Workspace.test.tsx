
import {
  fireEvent,
  render,
  screen,
} from '@testing-library/react'

import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import { cleanup } from '@testing-library/react'
import Workspace from '../src/features/workspace/Workspace'

afterEach(cleanup)

vi.mock('../src/features/editor/SQLEditor', () => ({
  default: ({
    value,
    onChange,
  }: {
    value: string
    onChange: (value: string) => void
  }) => (
    <textarea
      aria-label="SQL query editor"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  ),
}))

describe('SQL Workspace', () => {
  it('renders the initial SQL query', async () => {
    render(<Workspace />)

    const editor = await screen.findByRole('textbox', {
      name: 'SQL query editor',
    })

    expect(editor).toHaveValue('SELECT * FROM users;')
  })

  it('updates the query when the editor content changes', async () => {
    render(<Workspace />)

    const editor = await screen.findByRole('textbox', {
      name: 'SQL query editor',
    })

    fireEvent.change(editor, {
      target: { value: 'SELECT id FROM users;' },
    })

    expect(editor).toHaveValue('SELECT id FROM users;')
  })

  it('resets the query to its initial value', async () => {
    render(<Workspace />)

    const editor = await screen.findByRole('textbox', {
      name: 'SQL query editor',
    })

    fireEvent.change(editor, {
      target: { value: 'SELECT name FROM users;' },
    })

    fireEvent.click(
      screen.getByRole('button', { name: /reset/i })
    )

    expect(editor).toHaveValue('SELECT * FROM users;')
  })

  it('keeps query execution disabled', () => {
    render(<Workspace />)

    expect(
      screen.getByRole('button', { name: /run query/i })
    ).toBeDisabled()
  })
})
