import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { forestFloor, ground, root, stone, type Terrain } from '../botany/forestFloor.ts'
import { address, bank, edgeAt, extent, pondEdge, pondReach, rocks, samples, section, shoreline, smooth, span, waterLevel, waterline, type Landscape, type PondEdge } from '../botany/landscape.ts'
import { watersideBushes } from './watersideBushes.ts'
import { idleClock } from '../botany/growth.ts'
import { fernCrown } from '../botany/stemForms.ts'

const { abs, sin, cos } = Math
const meadow = new T.Color(0x779045), moss = new T.Color(0x445125), soil = new T.Color(0x403022)
const sand = new T.Color(0xa28658)
function cover(land: Landscape, at: number) {
  switch (section(land, at)?.biome) {
    case 'Lawn': return meadow
    case 'Flowerbed': return soil
    default: return moss
  }
}

// Grow the transition from the protected side margin into a wide
// foreground. The inner part of the planting area stays at its old height.
function margin(edge: PondEdge, x: number, z: number) {
  const across = (x-edge.x)*edge.direction
  const front = smooth((z-extent.z)/1.62)
  const inner = span/2-extent.x
  const limit = across > 0 ? span : span/2
  const width = inner + (limit-inner)*front
  return smooth((width-abs(across))/(inner/2+(limit/2-inner/2)*front))
}

export function elevation(land: Landscape, x: number, z: number) {
  const d = bank(land,x,z)
  const base = ground(x,z)
  const at = address(x)
  const local = x-at*span
  const gap = span/2-abs(local)
  const join = edgeAt(land,x)
  const strength = join ? margin(join,x,z) : 0
  let height = base
  if (section(land,at)?.biome === 'Pond' && d < 1.2) {
    const shore = waterLevel + .8*Math.max(-.6,d)
    const open = section(land,at+Math.sign(local))?.biome === 'Pond'
    const shelf = Math.max(base,waterLevel+.17+.055*sin(5*x+z*2))
    const dry = shelf+(base-shelf)*smooth((d-.4)/.8)
    height += (shore+(dry-shore)*smooth(d/.32)-base)*(open ? 1 : smooth(gap/.19))
  }
  if (!join || !strength) return height
  const rise = join.kind === 'Woodland' ? .33 : join.kind === 'Flowerbed' ? .23 : .15
  const lip = waterLevel + .53*Math.min(0,Math.max(-1,d))
    + (rise+.046*sin(z*4+x*6)+.026*cos(z*7-x*5))*smooth(d/.52)
  const back = smooth((d-.48)/.7)*(1-smooth((z-1.6)/1.1))
  return height+(lip+(base-lip)*back-height)*strength
}

// Depth-test the waterline in the main image but leave the exposed water
// transparent. The pond pass draws into those openings under the bank.
function water(land: Landscape, at: number) {
  // Concentrate rows near the ripple line and the old planting islets.
  // Leave enough flat water in front for the shallowest camera angle.
  const left = pondEdge(land,at-1) ? pondReach : 0
  const right = pondEdge(land,at) ? pondReach : 0
  const width = span+left+right
  const columns = Math.ceil(96*width/span), rows = 88
  const geo = new T.PlaneGeometry(width, 1, columns, rows)
  const p = geo.attributes.position
  const depth = []
  const ripple = samples(land,at,9)
  const rx = at*span+(ripple()-.5)*2.5, rz = .82+3.1*ripple()
  for (let i=0; i<p.count; i++) {
    const x = (at-.5)*span-left+width*(i%(columns+1))/columns
    const t = Math.floor(i/(columns+1))/rows
    const z = shoreline(land,x)-.09+3*t+17*t**5
    p.setXYZ(i, x, waterLevel, z)
    geo.attributes.uv.setXY(i,rx,rz)
    const d = bank(land,x,z)
    depth.push(Number.isFinite(d) ? -d : -1)
  }
  geo.setAttribute('depth', new T.Float32BufferAttribute(depth,1))
  const surface = new T.Mesh(geo, new T.ShaderMaterial({
    vertexShader: `
      attribute float depth;
      varying float wet;
      void main(){
        wet=depth;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying float wet;
      void main(){
        if (wet < 0.) discard;
        gl_FragColor = vec4(0.);
      }`,
  }))
  surface.name = 'water'
  return surface
}

// Short turf, longer blades at the back and upright sedges by the water.
// Batch all blades in one mesh, with the darkest colour at the roots.
function grasses(land: Landscape, at: number, edges: PondEdge[]) {
  const kind = section(land,at)?.biome
  const lawn = kind === 'Lawn'
  const pond = kind === 'Pond'
  const rand = samples(land, at, 2)
  const points: number[] = [], colours: number[] = [], indices: number[] = []
  const green = new T.Color(0x99b750), dry = new T.Color(0xd4ad5f)
  function clump(x: number, z: number, size: number, reed: boolean, turf: boolean, random: () => number) {
    const tint = (.48+.4*random())*(1-.64*smooth((abs(z)-1.5)/1.2))
    const y = elevation(land,x,z)
    for (let j=0; j<(turf ? 7 : 22); j++) {
      const angle = j*2.4+random(), dx = cos(angle), dz = sin(angle)
      const length = size*(.43+.75*random())
      const bend = random()*(reed ? .48 : .95)
      const width = (.007+.014*random())*(turf ? .61 : 1)
      const tone = (random()<.09 ? dry : green).clone().multiplyScalar(tint)
      const rows = turf ? 2 : 5
      for (let k=0; k<=rows; k++) {
        const t = k/rows
        const reach = .068 + bend*length*t**1.7
        const h = y-(turf ? .026 : .057)+length*t*(1-.74*bend*t*t)
        const light = .09 + t*t
        const index = points.length/3
        for (const sign of [-1,1]) {
          const w = width*sign*(1-t*t)
          points.push(x+reach*dx-dz*w,h,z+reach*dz+dx*w)
          colours.push(tone.r*light,tone.g*light,tone.b*light)
        }
        if (k) indices.push(index-2,index-1,index,index,index-1,index+1)
      }
    }
  }
  for (let i=0; i<(lawn ? 1250 : 100); i++) {
    const x = (at + rand()-.5)*span
    const turf = !pond && i>=92
    const reed = pond && i<26
    let z: number, size: number
    if (pond) {
      // Taller clumps frame gaps in the bank where a gardener can sow.
      z = reed ? shoreline(land,x)-rand()*.08 : -1.72-rand()*.72
      size = reed ? .21+.62*rand()**3 : (.54+rand()*1.14)*(.82+.26*sin(x*4))
    } else {
      const front = rand() < .46
      z = turf ? rand()*4.9-2.45 : (front ? 1 : -1)*(1.7+rand()*.83)
      size = turf ? .055+.12*rand() : (.32+rand()*.86)*(front ? .39 : 1)*(lawn ? .43 : 1)
    }
    if (!pond && bank(land,x,z)<.035) size = 0
    clump(x,z,size,reed,turf,rand)
  }
  if (pond) for (const edge of edges) {
    const random = samples(land,at,40+edge.direction)
    const lawn = edge.kind === 'Lawn'
    const clusters = lawn ? 17 : edge.kind === 'Woodland' ? 8 : 5
    for (let i=0; i<clusters; i++) {
      const centre = .08+(i+random())*6.6/clusters
      const scale = (lawn ? .41 : .3)+random()*.61
      const offset = random()*.18
      for (let j=0; j<5; j++) {
        const z = centre+(random()-.5)*.51
        const x = waterline(edge,z)+edge.direction*(offset+(random()-.5)*.22)
        clump(x,z,scale*(.52+.58*random()),j<3,false,random)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setIndex(indices)
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colours,3))
  geo.computeVertexNormals()
  return new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
}

// The pond owns each shared bank once. Keep large features outside the
// planting envelope, with small stones gathering in uneven pockets.
function dressBank(land: Landscape, at: number, edge: PondEdge, patch: Parameters<Terrain['build']>[0]) {
  const rand = samples(land,at,30+edge.direction)
  const wood = edge.kind === 'Woodland'
  const bed = edge.kind === 'Flowerbed'
  const side = edge.direction
  const shore = (z: number, inland: number) => waterline(edge,z)+side*inland
  const stones: T.BufferGeometry[] = []
  const clusters = bed ? 22 : wood ? 9 : 8
  for (let i=0; i<clusters; i++) {
    const centre = .07+(i+rand())*6.95/clusters
    const radius = (bed ? .19 : wood ? .34 : .18)*(.39+.61*rand())
    for (let j=0; j<(bed ? 9 : 5); j++) {
      const z = centre+.4*(rand()-.5)
      const offset = (rand()-.45)*(bed ? .45 : .26)
      const x = z < 1.78 ? edge.x+T.MathUtils.clamp(shore(z,offset)-edge.x,-.3,.3) : shore(z,offset)
      const size = Math.min(z<1.78 ? .135 : .38, radius*(j ? .2+.51*rand() : 1))
      const y = Math.max(waterLevel-.05,elevation(land,x,z)) + size*(bed ? .09 : -.12)
      stones.push(stone(x,y,z,size,size*(.47+rand()*.41),size*1.21,size>.15 ? 24 : 12))
    }
  }
  patch(mergeGeometries(stones),'rock',wood ? .7 : bed ? .06 : .26)
  if (wood) {
    const z = 2.15+rand()*.66
    const path = (depth: number, offset: number, h: number) =>
      [shore(depth,offset),waterLevel+h,depth]
    patch(root([path(z-.28,1.14,-.24),path(z-.1,.84,.21),path(z,.38,.27),
      path(z+.29,.08,.19),path(z+.88,-.18,.06),path(z+1.23,-.47,-.15)],.22),'root',.62)
    patch(root([path(z,.39,.24),path(z+.04,.07,.15),
      path(z-.23,-.24,.055),path(z-.26,-.46,-.08)],.13),'root',.45)
  }
}

export function terrain(land: Landscape, at: number, veins: T.Texture, light: T.IUniform<number>) {
  const kind = section(land,at)?.biome
  const edges = [pondEdge(land,at-1),pondEdge(land,at)].filter((e): e is PondEdge => !!e)
  const { group } = forestFloor(false, undefined, {
    foreground(x,z) {
      const join = edgeAt(land,x)
      return join ? margin(join,x,z) : 0
    },
    tint(p, colour) {
      const here = address(p.x)
      const local = p.x-here*span
      const neighbour = here + Math.sign(local)
      const edge = span/2-abs(local)
      const blend = .5*smooth(1-edge/(.36+.08*sin(p.z*6+here*span+neighbour*span)))
      colour.copy(cover(land,here)).lerp(cover(land,neighbour),blend)
      const d = bank(land,p.x,p.z)
      const join = edgeAt(land,p.x)
      if (d < 1.1 && section(land,here)?.biome === 'Pond') {
        const bare = .54+.27*sin(p.x*3.1+p.z*2)+.18*cos(p.x*7-p.z*4)
        colour.lerp(soil,bare*(1-smooth((d-.4)/.7)))
        colour.lerp(sand,.73*(1-smooth(d/.19)))
      }
      if (join) {
        const amount = margin(join,p.x,p.z)
        if (!amount) return
        const wet = smooth((d+.03)/.32)
        const cover = join.kind === 'Lawn' ? meadow : join.kind === 'Woodland' ? moss : soil
        const grit = join.kind === 'Flowerbed' ? .51 : .22
        const mixed = soil.clone().lerp(sand,grit+.15*sin(p.x*13+p.z*8))
        mixed.lerp(cover,wet*(.75+.22*sin(p.x*4-p.z*5)))
        colour.lerp(mixed,amount)
      }
    },
    build(patch) {
      const bed = new T.PlaneGeometry(span, 10, 64, edges.length ? 180 : 124).rotateX(-Math.PI/2)
      const p = bed.attributes.position
      for (let i=0; i<p.count; i++) {
        // Evaluate both copies of a shared edge at the very same x.
        const x = (at-.5+(i%65)/64)*span
        const row = Math.floor(i/65)
        const z = -5+row*10/124+11*smooth((row-136)/52)
        p.setXYZ(i,x,elevation(land,x,z),z)
      }
      patch(bed, 'soil', .62)
      for (const { x,z,w,h,d } of rocks(land,at)) {
        const y = kind === 'Pond' ? waterLevel+.02 : ground(x,z)-.06
        patch(stone(x,y,z,w,h,d,56), 'rock', .78)
      }
      const centre = at*span
      const rand = samples(land, at, 3)
      const roots = samples(land,at,7)
      if (kind === 'Pond' && roots()>.26) {
        const [rock] = rocks(land,at)
        const side = Math.sign(rock.x-centre)
        const x = rock.x+.22*side, z = rock.z
        // A forked root threads between mossed stones and slips under water.
        const y = waterLevel
        const reach = .65+roots()*.63
        patch(root([[x,y+.05,z-.85],[x,y+.29,z-.41],[x-.58*side,y+.18,z-.27],
          [x-.94*side*reach,y+.12,z+.06],[x-1.19*side*reach,y+.04,z+.24],[x-1.46*side*reach,y-.14,z+.54]],.12+.07*roots()),'root',.44)
        if (roots()<.72) patch(root([[x-.53*side,y+.18,z-.25],[x-.81*side,y+.09,z+.12],
          [x-.76*side,y-.12,z+.55]],.095),'root',.4)
      }
      if (kind === 'Woodland') {
        const side = rand()<.5 ? 1 : -1
        for (const direction of [side,-side]) {
          const x = centre+direction*(1.02+rand()*.52)
          const z = -2.15+rand()*.13
          const y = ground(x,z)
          const w = direction===side ? .58 : .32
          patch(root([[x+.7*direction,7,z-.5],[x-.2*direction,2,z],[x,y+.46,z],
            [x+.13*direction,y,z+.25],[x+.34*direction,y-.42,z+.49]],w),'root',.44)
          patch(root([[x,y+.31,z],[x-.38*direction,y+.04,z+.18],
            [x-1.3*direction,y-.21,z+.49]],w*.53),'root',.5)
        }
      }
      for (let i=0; i<17; i++) {
        const x = centre+(rand()-.5)*span
        const pond = kind === 'Pond'
        const z = pond ? shoreline(land,x)+.04+rand()*.18 : (i%2 ? -1 : 1)*(1.8+rand()*.61)
        const r = pond ? .032+rand()**2*.1 : .047+rand()**3*.19
        if (!pond && bank(land,x,z)<.06) continue
        patch(stone(x,pond ? waterLevel-.014 : elevation(land,x,z)-.03,z,r,r*.75,r*.9,12),'rock',.27)
      }
      if (kind === 'Pond') for (const edge of edges) dressBank(land,at,edge,patch)
    },
  })
  group.add(grasses(land,at,edges))
  if (kind === 'Pond') group.add(water(land,at),watersideBushes(land,at))
  if (kind === 'Flowerbed' || kind === 'Woodland') {
    for (const [offset,z,size] of [[-1.68,-1.62,.68],[1.8,.36,.48]]) {
      const x = at*span+offset
      const clock = idleClock(true)
      const fern = fernCrown(veins,light,clock)
      fern.scale.setScalar(size*(kind==='Woodland' ? 1.45 : 1))
      fern.position.set(x,elevation(land,x,z)-.05,z)
      clock.seek(1,0)
      group.add(fern)
    }
  }
  return group
}
