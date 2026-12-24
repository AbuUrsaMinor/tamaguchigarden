import * as T from 'three'
import { randomSequence, type Genome } from '../botany/genome.ts'

// Each organ ages independently but uses the same vein map and daylight.
export function individual(material: T.ShaderMaterial) {
  const instance = material.clone()
  instance.uniforms.veins = material.uniforms.veins
  instance.uniforms.light = material.uniforms.light
  return instance
}

// The midrib, side branches and tiny forks follow the surface's UV coordinates.
export function veinMap() {
  const rand = randomSequence(4)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const c = canvas.getContext('2d')!
  c.strokeStyle = 'white'
  c.lineCap = 'round'
  function branch(x: number, y: number, dx: number, dy: number, depth: number) {
    c.globalAlpha = [0.34, 0.53, 0.74][depth]
    c.lineWidth = [0.9, 1.6, 2.8][depth]
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(x + dx * 0.25, y + dy * 0.8, x + dx, y + dy)
    c.stroke()
    if (!depth) return
    for (let i = 0; i < (depth === 2 ? 8 : 3); i++) {
      const t = 0.04 + rand() * 0.84
      branch(x + dx * (0.5 * t + 0.5 * t * t), y + dy * (1.6 * t - 0.6 * t * t),
        dx * (0.08 + rand() * 0.36), dy * (0.25 + rand() * 0.36), depth - 1)
    }
  }
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 15; i++) {
      branch(512, 1080 - (i + rand() * 0.4) * 70, dir * (445 + rand() * 80), -240 + rand() * 120, 2)
    }
  }
  c.fillStyle = 'white'
  for (let i = 0; i < 6500; i++) {
    c.globalAlpha = rand() * 0.65
    c.beginPath()
    c.arc(rand() * 1024, rand() * 1024, rand() ** 3 * 2.8, 0, Math.PI * 2)
    c.fill()
  }
  return new T.CanvasTexture(canvas)
}

export function tissue(g: Genome, organ: 'stem' | 'leaf' | 'petal', veins: T.Texture, light: T.IUniform<number>) {
  const pigment = (offset: number, saturation: number, l: number) =>
    new T.Color().setHSL((hue + offset) / 360, saturation, l)
  const { hue, silk, glow } = g.family === 'Moonveil' ? g : { hue: 0, silk: 0, glow: 0 }
  const glass = organ === 'petal' && silk > 75
  return new T.ShaderMaterial({
    lights: true,
    uniforms: {
      ...T.UniformsUtils.clone(T.UniformsLib.lights),
      fernTone: { value: g.family === 'Silverfrond' ? new T.Vector3(g.silver/100, g.bronze/100, 1) : new T.Vector3() },
      veins: { value: veins }, stem: { value: organ === 'stem' }, petal: { value: organ === 'petal' }, light,
      base: { value: pigment(-12, 0.53, 0.31) },
      middle: { value: pigment(13, 0.43, 0.7) },
      tip: { value: pigment(76, 0.52, 0.79) },
      glow: { value: glow * 0.01 }, silk: { value: silk * 0.01 },
      decay: { value: 0 },
    },
    side: T.DoubleSide, transparent: glass, depthWrite: !glass, forceSinglePass: true,
    vertexShader: `
      #include <common>
      #include <shadowmap_pars_vertex>
      #include <morphtarget_pars_vertex>
      varying vec2 coord;
      varying vec3 n, view;
      void main() {
        coord = uv;
        vec3 objectNormal = normal;
        vec3 transformed = position;
        #include <morphnormal_vertex>
        #include <morphtarget_vertex>
        n = normalMatrix * objectNormal;
        vec3 transformedNormal = normalize(n);
        vec4 worldPosition = modelMatrix * vec4(transformed,1.);
        #include <shadowmap_vertex>
        view = (modelViewMatrix * vec4(transformed,1.)).xyz;
        gl_Position = projectionMatrix * vec4(view,1.);
      }
    `,
    fragmentShader: `
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      varying vec2 coord;
      varying vec3 n, view;
      uniform sampler2D veins;
      uniform bool stem, petal;
      uniform vec3 base, middle, tip, fernTone;
      uniform float glow, silk, light, decay;

      // A height field in model units keeps fine veins visible from raking angles.
      vec3 bump(vec3 normal, float h) {
        vec3 dx = dFdx(view), dy = dFdy(view);
        vec3 a = cross(dy,normal), b = cross(normal,dx);
        float det = dot(dx,a);
        vec3 grad = (dFdx(h)*a + dFdy(h)*b) / max(abs(det),.0000001);
        return normalize(normal - sign(det) * grad / (1. + length(grad)*2.));
      }
      void main() {
        vec3 N = normalize(n);
        if (N.z < 0.) N = -N;
        float t = coord.y;
        float x = 2. * coord.x - 1.;
        float ax = abs(x);
        float pattern = texture2D(veins,coord).a;
        float edge = 1. - smoothstep(.0,.046, min(1. - ax, (1. - t)*3.));
        float rib = exp(-ax * (36. + 55.*t));
        float fiber = sin(x*151.+sin(12.*t+x*28.)+x*12.*t);
        float fork = t - .13*ax - .04*x*x;
        float lateral = pow(.5+.5*cos(59.69*fork+.48*sin(27.*t)),13.) * (1.-.6*ax);
        float fine = sin(t*233.+sin(x*42.)*3.+x*65.)*cos(x*94.+sin(t*84.)*4.);
        float ribs = sin(6.28318*(t*13.+1.2*coord.x)+.72*sin(30.*coord.x));
        float relief = stem ? .0012*ribs : petal ? .00031*fiber + .0013*pattern :
          (.006*lateral + .005*pattern + .009*rib + .00032*fine)*sin(3.14159*t);
        // Fade fine ridges as a fern leaflet shrinks to just a few pixels.
        bool fern = fernTone.z > 0.;
        float detail = 1. - smoothstep(.04,.45,fwidth(x));
        N = bump(N, relief * (fern ? mix(.06,.32,detail) : 1.));
        vec3 L = directionalLights[0].direction;
        float visibility = getShadowMask();
        float incidence = dot(N,L);
        float sun = max(0.,incidence) * visibility;
        float back = max(0.,-incidence) * visibility;
        float spec = pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),25.) * visibility;
        float rim = pow(max(0.,1.-abs(N.z)), 3.);
        // Cool indirect light reaches the underside even in the shadow of a petal.
        vec3 sky = mix(vec3(.87,.93,1.),vec3(1.,.99,.96),visibility);
        vec3 illumination = light * mix(vec3(.74,.87,1.12),vec3(1.),smoothstep(.5,1.,light));
        vec3 col;
        float opacity = 1.;
        if (!petal) {
          // The same olive pigment runs through the stem, petiole and central rib.
          float mid = stem ? 1. : max(1.-smoothstep(.0,.25,t),rib);
          vec3 green = mix(vec3(.067,.234,.139),vec3(.29,.418,.166),mid);
          green *= fern ? .69 + .51*sun + .15*back + .08*N.y
                        : .61 + .71*sun + .2*back + .1*N.y;
          if(stem) {
            green *= .91 + .09*ribs + .035*fine;
          } else {
            float veinContrast = fern ? mix(.32,.8,detail) : 1.;
            green += vec3(.14,.125,.031) * (.58*lateral + .85*pattern + .3*edge) * veinContrast;
            green += vec3(.12,.17,.028) * (.55*ax + back*.8) * (1.-mid);
            green *= .96 + .045*sin(10.*t+4.*x) + .017*fine;
          }
          if (fern) {
            // Matte fronds and fiddleheads keep their colour as the camera turns.
            spec = 0.;
            rim = 0.;
            if (fernTone.z > 1.) {
              green = mix(green, vec3(.48,.6,.23)*(.76+.32*sun), (fernTone.z-1.)*smoothstep(.1,.8,coord.x));
            }
            if (!stem) {
              // Blend silver into the pigment, preserving the underlying leaf relief.
              float stripe = (1.-smoothstep(.0,.92,ax+.05*sin(fork*59.69))) * fernTone.x;
              green *= vec3(.88,1.04,1.11);
              green = mix(green,vec3(.39,.55,.42)*(.68+.3*sun),stripe*.56);
              float bronze = fernTone.y * smoothstep(.47,1.,t);
              green = mix(green,vec3(.55,.32,.14)*(.53+.59*sun),bronze);
            }
          }
          col = (green + vec3(.13,.135,.09)*spec + vec3(.07,.1,.06)*rim)*illumination*sky;
          // Warm sun on thin blades, with deeper, cooler folds under the canopy.
          float daylight = smoothstep(1.14, 1.28, light);
          float exposure = (.25 + .42*sun + .18*back + .15*visibility) * (stem ? .48 : 1.);
          col += daylight * exposure * (fern ? vec3(.25,.32,.073) : vec3(.12,.17,.036));
        } else {
          float tint = t + .056*ax + .035*sin(x*8.+t*4.);
          col = mix(base,middle,smoothstep(.02,.71,tint));
          col = mix(col,tip,smoothstep(.46,1.,tint));
          float thinness = smoothstep(.0,.65,t) * (.52 + .48*ax);
          float through = silk * thinness * (.12*visibility + .36*back + .08*rim);
          float textureLight = .016*fiber + .023*sin(32.*x+3.*t) + .011*fine;
          float fold = 1. - .18*smoothstep(.15,.83,-x)*sin(3.14159*t);
          float diffuse = .61 + .5*sun + .06*N.y + through + textureLight;
          col *= sky * illumination * diffuse * (.58+.42*smoothstep(0.,.74,t))*fold;
          col += illumination * vec3(1.,.98,.93)*(.13*spec+.026*pattern+.023*rib+.05*edge*visibility);
          vec3 veinColor = mix(middle,vec3(1.),.54);
          col += veinColor * (pattern*.38 + rib*.14 + .12*rim + edge*.16)*glow*glow;
          col += vec3(.52,.28,.08)*exp(-t*8.)*illumination;
          // Retain the folds in pale petals in full daylight.
          vec3 high = max(col - .8, vec3(0.));
          col -= smoothstep(1.14, 1.28, light) * high * high / (.2 + high);
          // Most petals transmit light without revealing the geometry behind them.
          opacity = 1. - smoothstep(.75,1.,silk)*(.31-.13*ax-.10*rim)*(1.-edge);
        }
        if (decay > 0.) {
          // Colour breaks at the edge and tip before reaching the central rib.
          float dry = decay * 1.64 + (stem ? coord.x : t*.45 + ax*.24 - rib*.12)
                    + .08*fine + .05*sin(17.*t+7.*x);
          vec3 straw = petal ? vec3(.63,.39,.27) : vec3(.49,.31,.08);
          vec3 rust = mix(straw,vec3(.17,.067,.028),smoothstep(1.35,2.2,dry));
          col = mix(col, rust * (.48+.52*sun+.08*fine+.15*pattern)*illumination*sky,
            smoothstep(.83,1.56,dry));
        }
        gl_FragColor = vec4(col,opacity);
      }
    `,
  })
}
