
type SQLValue = string | number | null | Uint8Array

export function formatSQLValue(value: SQLValue): string {
  if (value === null) return 'NULL'

  if (value instanceof Uint8Array) {
    return `BLOB (${value.length} bytes)`
  }

  return String(value)
}
