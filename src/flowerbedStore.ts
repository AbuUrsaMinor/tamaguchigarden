import { openDB } from 'idb'
import { readBed, type Flowerbed } from './botany/flowerbed'

// A separate database keeps experiments away from both historical layouts.
// Check the previous revision inside the write transaction, including undo.
export async function flowerbedStore(next?: Flowerbed) {
  const db = await openDB('tamaguchi-sandbox', 1, {
    upgrade(db) { db.createObjectStore('beds') },
  })
  try {
    if (!next) return readBed(await db.get('beds', 'flowerbed'), crypto.getRandomValues(new Uint32Array(1))[0])
    const tx = db.transaction('beds', 'readwrite')
    const previous = readBed(await tx.store.get('flowerbed'))
    if (previous.revision + 1 === next.revision) {
      await tx.store.put(next, 'flowerbed')
      await tx.done
      return next
    }
    await tx.done
    return previous
  } finally {
    db.close()
  }
}
