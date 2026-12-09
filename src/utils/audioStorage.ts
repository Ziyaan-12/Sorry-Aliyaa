const DB_NAME = 'little-book-media-db'
const STORE_NAME = 'audio'
const TRACK_KEY = 'custom-track'

export interface StoredAudioTrack {
  name: string
  blob: Blob
}

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function saveAudioTrack(track: StoredAudioTrack): Promise<void> {
  try {
    const db = await openMediaDb()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).put(track, TRACK_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
    db.close()
  } catch {
    // Ignore storage failures in private browsing modes.
  }
}

export async function loadAudioTrack(): Promise<StoredAudioTrack | null> {
  try {
    const db = await openMediaDb()
    const result = await new Promise<StoredAudioTrack | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const req = tx.objectStore(STORE_NAME).get(TRACK_KEY)
      req.onsuccess = () => resolve((req.result as StoredAudioTrack | undefined) ?? null)
      req.onerror = () => reject(req.error)
    })
    db.close()
    return result
  } catch {
    return null
  }
}

export async function clearAudioTrack(): Promise<void> {
  try {
    const db = await openMediaDb()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).delete(TRACK_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
    db.close()
  } catch {
    // Ignore storage failures.
  }
}
