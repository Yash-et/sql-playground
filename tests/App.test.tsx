import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { vi } from 'vitest'

vi.mock('../src/features/editor/SQLEditor', () => ({
  default: ({ value }: { value: string }) => (
    <textarea
      aria-label="SQL query editor"
      value={value}
      readOnly
    />
  ),
}))

describe('SQL Playground Application', () => {
  it('renders the application branding', () => {
    render(<App />)

    const brand = document.querySelector('.brand')

    expect(brand).not.toBeNull()

    expect(
      within(brand as HTMLElement).getByText('SQL', { exact: false })
    ).toBeInTheDocument()

    expect(
      within(brand as HTMLElement).getByText('Playground', { exact: true })
    ).toBeInTheDocument()
  })

  it('renders the SQL editor workspace', () => {
    render(<App />)

    expect(
      screen.getAllByRole('heading', { name: 'SQL Editor' }).length
    ).toBeGreaterThan(0)
  })

  it('renders the learning panel', () => {
    render(<App />)

    expect(
      screen.getAllByRole('heading', { name: 'Learning Space' }).length
    ).toBeGreaterThan(0)
  })

  it('renders the query results section', () => {
    render(<App />)

    expect(
      screen.getAllByRole('heading', { name: 'Query Results' }).length
    ).toBeGreaterThan(0)
  })
})
