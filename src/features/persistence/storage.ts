
import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

export interface SavedQuery {
  id: string
  name: string
  query: string
  updatedAt: number
}

interface SQLPlaygroundDB extends DBSchema {
  savedQueries: {
    key: string
    value: SavedQuery
  }
  workspace: {
    key: string
    value: {
      key: string
      query: string
    }
  }
  learning: {
    key: string
    value: {
      key: string
      completedIds: string[]
    }
  }
}

const DB_NAME = 'sql-playground'
const DB_VERSION = 1

let dbPromise: Promise<IDBPDatabase<SQLPlaygroundDB>> | undefined

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<SQLPlaygroundDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('savedQueries')) {
          db.createObjectStore('savedQueries', { keyPath: 'id' })
        }

        if (!db.objectStoreNames.contains('workspace')) {
          db.createObjectStore('workspace', { keyPath: 'key' })
        }

        if (!db.objectStoreNames.contains('learning')) {
          db.createObjectStore('learning', { keyPath: 'key' })
        }
      },
    }).catch((error: unknown) => {
      dbPromise = undefined
      throw error
    })
  }

  return dbPromise
}

// Saved queries


export async function saveQuery(
  name: string,
  query: string,
): Promise<SavedQuery> {
  const db = await getDB()

  const now = Date.now()
  const existingQueries = await db.getAll('savedQueries')

  const latestTimestamp = existingQueries.reduce(
    (latest, item) => Math.max(latest, item.updatedAt),
    0,
  )

  const updatedAt = Math.max(now, latestTimestamp + 1)

  const savedQuery: SavedQuery = {
    id: `query-${updatedAt}-${Math.random().toString(36).slice(2, 9)}`,
    name: name.trim(),
    query,
    updatedAt,
  }

  await db.put('savedQueries', savedQuery)
  return savedQuery
}


export async function getSavedQueries(): Promise<SavedQuery[]> {
  const db = await getDB()
  const queries = await db.getAll('savedQueries')

  return queries.sort((a, b) => b.updatedAt - a.updatedAt)
}

export async function deleteSavedQuery(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('savedQueries', id)
}

// Workspace state

export async function saveWorkspaceQuery(query: string): Promise<void> {
  const db = await getDB()

  await db.put('workspace', {
    key: 'current',
    query,
  })
}

export async function loadWorkspaceQuery(): Promise<string | null> {
  const db = await getDB()
  const workspace = await db.get('workspace', 'current')

  return workspace?.query ?? null
}

// Learning progress

export async function saveLearningProgress(
  completedIds: string[],
): Promise<void> {
  const db = await getDB()

  await db.put('learning', {
    key: 'progress',
    completedIds,
  })
}

export async function loadLearningProgress(): Promise<string[]> {
  const db = await getDB()
  const progress = await db.get('learning', 'progress')

  return progress?.completedIds ?? []
}
