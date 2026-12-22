
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'
import { cleanup } from '@testing-library/react'
import Workspace from '../src/features/workspace/Workspace'

const { executeQuery, initializeDatabase } = vi.hoisted(() => ({
  executeQuery: vi.fn(),
  initializeDatabase: vi.fn(),
}))

vi.mock('../src/features/database/database', () => ({
  executeQuery,
  initializeDatabase,
}))

vi.mock('../src/features/database/DatabaseExplorer', () => ({
  default: () => <div>Database Explorer</div>,
}))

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

afterEach(cleanup)

describe('SQL Workspace', () => {
  beforeEach(() => {
    initializeDatabase.mockReset()
    initializeDatabase.mockResolvedValue(undefined)
    executeQuery.mockReset()
  })
  it('renders the initial SQL query', async () => {
    render(<Workspace />)

    const editor = await screen.findByRole('textbox', {
      name: 'SQL query editor',
    })

    expect(editor).toHaveValue('SELECT * FROM users;')
  })

  it('updates the query when editor content changes', async () => {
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

    fireEvent.click(screen.getByRole('button', { name: /reset/i }))

    expect(editor).toHaveValue('SELECT * FROM users;')
  })

  it('disables query execution while the database initializes', () => {
    initializeDatabase.mockImplementation(
      () => new Promise(() => {}),
    )

    render(<Workspace />)

    expect(
      screen.getByRole('button', { name: /run query/i }),
    ).toBeDisabled()
  })

  it('displays successful query results', async () => {
    executeQuery.mockReturnValue([
      {
        columns: ['id', 'name'],
        values: [
          [1, 'Alice'],
          [2, 'Bob'],
        ],
      },
    ])

    render(<Workspace />)

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /run query/i }),
      ).toBeEnabled()
    })

    fireEvent.click(
      await screen.findByRole('button', { name: /run query/i,}),
    )

    expect(await screen.findByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
    expect(screen.getByText('2 rows')).toBeInTheDocument()
  })

  it('displays column headers when a query returns no rows', async () => {
    executeQuery.mockReturnValue([
      {
        columns: ['id', 'name'],
        values: [],
      },
    ])

    render(<Workspace />)

    fireEvent.click(
      await screen.findByRole('button', { name: /run query/i }),
    )

    expect(await screen.findByText('id')).toBeInTheDocument()
    expect(screen.getByText('name')).toBeInTheDocument()
    expect(screen.getByText('0 rows')).toBeInTheDocument()
  })

  it('displays SQL execution errors', async () => {
    executeQuery.mockImplementation(() => {
      throw new Error('SQL syntax error')
    })

    render(<Workspace />)

    fireEvent.click(
      await screen.findByRole('button', { name: /run query/i }),
    )

    expect(await screen.findByText('Query Error')).toBeInTheDocument()
    expect(screen.getByText('SQL syntax error')).toBeInTheDocument()
    expect(screen.getByText('Execution failed')).toBeInTheDocument()
  })

  it('displays multiple result sets', async () => {
    executeQuery.mockReturnValue([
      {
        columns: ['name'],
        values: [['Alice']],
      },
      {
        columns: ['city'],
        values: [['Mathura']],
      },
    ])

    render(<Workspace />)

    fireEvent.click(
      await screen.findByRole('button', { name: /run query/i }),
    )

    expect(await screen.findByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Mathura')).toBeInTheDocument()
    expect(screen.getByText('2 rows')).toBeInTheDocument()
  })
})
