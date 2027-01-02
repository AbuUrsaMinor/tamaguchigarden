import { profile } from './catalogue.ts'
import type { Stages } from './organStudies.ts'
import type { Species } from './program.ts'
import { stock } from './stock.ts'
import type { Section } from './landscape.ts'

export const categories = ['Flowers', 'Ground cover', 'Stems'] as const
type Category = typeof categories[number]

// Sandbox days run to a chosen pose on the stock plant's own timeline.
// Stop before fading. A suggested setting is a hint, never a planting ban.
function packet(species: Species, category: Category, setting: Section['biome'], radius: number,
  days: number, scale: number, end = 1, colour?: 'Cream' | 'Pink') {
  const item = stock.find(s => s.species === species)!
  const variant = item.stem ?? (colour === 'Pink' ? profile('Daisies').variants.indexOf('Rose') : 0)
  const name = colour ? colour+' daisy' : item.label
  let stages: Stages = profile(item.model, variant).stages
  // The original three packets use the actual opening times of the petals.
  if (colour) stages = [[0,'Leaves'],[1.25,'Bud'],[2.85,'Opening'],[5,'Bloom']]
  if (species === 'Tulip') stages = [[0,'Leaves'],[.64,'Bud'],[.8,'Opening'],[1,'Bloom']]
  return { item, variant, name, category, setting, radius, days, scale, end, stages }
}

// Keys are persisted, including both colours of the original daisy.
export const seeds = {
  cream: packet('Daisies','Flowers','Lawn',.39,5,.57,5,'Cream'),
  pink: packet('Daisies','Flowers','Lawn',.39,5,.57,5,'Pink'),
  tulip: packet('Tulip','Flowers','Flowerbed',.46,10,.7),
  rose: packet('Rose','Flowers','Flowerbed',.74,10,.65),
  moonveil: packet('Moonveil','Flowers','Woodland',.61,9,.72,45),
  globe: packet('Purple globe','Flowers','Flowerbed',.47,7,.66,7),
  lilac: packet('Lilac','Flowers','Woodland',.8,10,.79),
  clematis: packet('Clematis','Flowers','Flowerbed',.7,9,.79),
  delicate: packet('Delicate','Flowers','Woodland',.37,6,.58),
  posy: packet('Posy','Flowers','Flowerbed',.42,6,.56),
  forget: packet('Forget-me-not','Flowers','Pond',.39,5,.55),
  dandelion: packet('Dandelion','Flowers','Lawn',.42,5,.49,.68),

  fern: packet('Fern','Ground cover','Woodland',.61,7,.52),
  silverfrond: packet('Silverfrond','Ground cover','Woodland',.65,8,.66,53),
  rosette: packet('Rosette','Ground cover','Lawn',.43,5,.42),
  runner: packet('Runner','Ground cover','Lawn',.85,8,.4),
  dewcap: packet('Dewcap','Ground cover','Woodland',.38,3,.37,2.4),
  velvetmoss: packet('Velvetmoss','Ground cover','Woodland',.48,6,.27),
  grass: packet('Grass','Ground cover','Lawn',.36,4,.46),
  whispergrass: packet('Whispergrass','Ground cover','Pond',.52,6,.52),

  sapling: packet('Sapling','Stems','Woodland',.88,10,.8,14),
  shrub: packet('Shrub','Stems','Woodland',.69,9,.61),
  twining: packet('Twining','Stems','Flowerbed',.65,8,.82),
  soft: packet('Soft','Stems','Pond',.43,5,.57),
  woody: packet('Woody','Stems','Woodland',.67,8,.68),
}
export type Seed = keyof typeof seeds
export const packets = Object.keys(seeds) as Seed[]
