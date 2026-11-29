// Tiny IndexedDB wrapper for things too big for localStorage: uploaded PDFs and Pencil ink.
const DB = 'aurelia-files'
const VERSION = 1
let dbp: Promise<IDBDatabase> | null = null

function open(): Promise<IDBDatabase> {
  if (dbp) return dbp
  dbp = new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open(DB, VERSION)
      req.onupgradeneeded = () => {
        const db = req.result
        if (!db.objectStoreNames.contains('files')) db.createObjectStore('files')
        if (!db.objectStoreNames.contains('ink')) db.createObjectStore('ink')
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    } catch (e) { reject(e) }
  })
  dbp.catch(() => { dbp = null })
  return dbp
}

async function tx<T>(store: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open()
  return new Promise((resolve, reject) => {
    const t = db.transaction(store, mode)
    const req = fn(t.objectStore(store))
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export const idb = {
  put: (store: 'files' | 'ink', key: string, value: unknown) => tx(store, 'readwrite', s => s.put(value, key)),
  get: <T,>(store: 'files' | 'ink', key: string) => tx<T | undefined>(store, 'readonly', s => s.get(key) as IDBRequest<T | undefined>),
  del: (store: 'files' | 'ink', key: string) => tx(store, 'readwrite', s => s.delete(key)),
  keys: (store: 'files' | 'ink') => tx(store, 'readonly', s => s.getAllKeys()) as Promise<string[]>
}
