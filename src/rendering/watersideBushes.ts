import * as T from 'three'
import { Leaflets } from '../botany/fern.ts'
import { ground } from '../botany/forestFloor.ts'
import { samples, span, type Landscape } from '../botany/landscape.ts'

// Background foliage only. Fold the leaves along a pale midrib, keeping
// twigs and leaves together in a single draw for each stretch of bank.
export function watersideBushes(land: Landscape, at: number) {
  const rand = samples(land,at,5)
  const { sin, cos } = Math
  const strips = new Leaflets()
  const colours: number[] = []
  const bark = new T.Color(0x714a2b)
  const shade = new T.Color(0x184432), sun = new T.Color(0x8ea938)
  function twig(a: T.Vector3, b: T.Vector3, w: number) {
    strips.strip(a,b,w,.018,0,0,5)
    while (colours.length < strips.positions.length) colours.push(bark.r,bark.g,bark.b)
  }
  function leaf(a: T.Vector3, angle: number, size: number, level: number) {
    const b = a.clone().addScaledVector(new T.Vector3(cos(angle),rand()*.91-.25,sin(angle)),size)
    strips.strip(a,b,size*(.21+rand()*.13),size*(.35-rand()*.7),rand()*2.2-1.1,.033,10)
    const colour = shade.clone().lerp(sun,rand()*.46+.43*level)
    const value = (.31+.59*level)*(.57+.6*rand())
    for (let i=0; i<=10; i++) {
      for (const k of [.78,1.31,1]) {
        const f = value*(.52+i*.065)*k
        colours.push(colour.r*f,colour.g*f,colour.b*f)
      }
    }
  }

  const sites = samples(land,at,8)
  const side = sites()<.5 ? -1 : 1
  const positions = [side*(.35+sites()*1.21)]
  if (sites() < .84) positions.push(-side*(.8+.76*sites()))
  for (const [index,offset] of positions.entries()) {
    const x = at*span+offset
    const z = -2.04-.35*rand()
    const base = new T.Vector3(x,ground(x,z)-.13,z)
    const scale = index===0 ? 1.74+.59*rand() : 1.07+.55*rand()
    for (let i=0; i<10; i++) {
      const turn = i*2.4+rand()*.5
      const spread = .14+.39*rand()
      const height = scale*(1.19-.9*spread)*(.83+.32*rand())
      let joint = base
      for (let j=1; j<=6; j++) {
        const t = j/6
        const reach = spread*scale*t**1.25
        const next = new T.Vector3(x+reach*cos(turn)+.065*sin(t*5+i),base.y+height*t,z+reach*sin(turn))
        twig(joint,next,.026-.014*t)
        if (j>=2) {
          const angle = turn+j*2.4
          const tip = next.clone().add(new T.Vector3(.29*cos(angle),.19+.1*rand(),.29*sin(angle)))
          twig(next,tip,.011)
          for (let k=0; k<5; k++) {
            const origin = next.clone().lerp(tip,.2+.2*k)
            leaf(origin,angle+(k===4 ? 0 : (k%2 ? 1 : -1)*(1.26-.16*k)),.17+rand()*.21,t)
          }
        }
        joint = next
      }
    }
  }
  const geo = strips.geometry()
  geo.setAttribute('color',new T.Float32BufferAttribute(colours,3))
  const bushes = new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
  bushes.name = 'Bank shrubs'
  return bushes
}
