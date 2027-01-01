import type { StemLeaf } from './stemRecipe.ts'
import { plantNames, type StudyName, type WholePlantName } from './catalogue.ts'
import type { Species } from './program.ts'
import { flowerNames, stemNames } from './organStudies.ts'

// Stock entries describe the original models. A session's changes belong to
// the specimen in the viewer, so they never create or replace gallery items.
export type StockPlant = {
  species: Species
  label: string
  slug: string
  model: WholePlantName | 'Stem study'
  stem?: number
  flower?: number
}
export type StockView = { item: StockPlant, choice: number, stemLeaf: StemLeaf }
export type Selection = StockPlant | StudyName

function entry(model: WholePlantName | 'Stem study', form: Species, label: string = form): StockPlant {
  const flower = flowerNames.indexOf(form === 'Daisies' ? 'Daisy' : form)
  return {
    species: form, label,
    slug: form.toLowerCase().replace(' ', '-'),
    model,
    stem: model === 'Stem study' ? stemNames.indexOf(form) : undefined,
    flower: flower < 0 ? undefined : flower,
  }
}

// Only include forms selected for the gallery. Prototypes can still be
// developed through direct links before they get a stock portrait.
function specimen(form: Species, label: string = form) {
  return entry('Stem study', form, label)
}

export const stock = [
  ...plantNames.map(name => entry(name, name)),
  specimen('Clematis'),
  specimen('Dandelion'),
  specimen('Delicate'),
  specimen('Fern', 'Fern crown'),
  specimen('Forget-me-not'),
  specimen('Grass'),
  specimen('Lilac'),
  specimen('Posy'),
  specimen('Rose'),
  specimen('Runner'),
  specimen('Shrub'),
  specimen('Soft', 'Soft shoot'),
  specimen('Tulip'),
  specimen('Twining', 'Twining vine'),
  specimen('Woody', 'Woody shoot'),
].sort((a, b) => a.label.localeCompare(b.label, 'en'))
