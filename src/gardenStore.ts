import { openDB, type DBSchema } from 'idb'
import { resume, type GardenSave } from './botany/calendar'

interface GardenDatabase extends DBSchema {
  gardens: { key: string, value: GardenSave }
}

// Reading and writing in the same transaction prevents two tabs from
// seeding different gardens or overwriting a newer day with an older one.
export async function visitGarden(onBlocked?: () => void) {
  const db = await openDB<GardenDatabase>('tamaguchi-garden', 2, {
    // Both the old prototype (plants) and the first living garden (gardens)
    // used version 1. Keep either store and add only what is missing.
    upgrade(db) {
      if (!db.objectStoreNames.contains('gardens')) db.createObjectStore('gardens')
    },
    blocked: onBlocked,
  })
  try {
    const tx = db.transaction('gardens', 'readwrite')
    const previous = await tx.store.get('home')
    const saved = resume(previous, new Date(), crypto.getRandomValues(new Uint32Array(1))[0])
    if (previous !== saved) await tx.store.put(saved, 'home')
    await tx.done
    return saved.world
  } finally {
    db.close()
  }
}
