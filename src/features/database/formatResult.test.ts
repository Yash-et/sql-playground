
import { describe, expect, it } from 'vitest'
import { formatSQLValue } from './formatResult'

describe('formatSQLValue', () => {
  it('formats strings', () => {
    expect(formatSQLValue('Alice')).toBe('Alice')
  })

  it('formats numbers', () => {
    expect(formatSQLValue(42)).toBe('42')
  })

  it('formats NULL values', () => {
    expect(formatSQLValue(null)).toBe('NULL')
  })

  it('formats blobs', () => {
    expect(formatSQLValue(new Uint8Array([1, 2, 3]))).toBe(
      'BLOB (3 bytes)',
    )
  })
})
