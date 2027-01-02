import * as T from 'three'
import { daylight, type GardenLight } from './gardenHour.ts'
import { weatherShader } from './gardenWeather.ts'
import { restingTilt } from './gardenCamera.ts'

// Openings in the overhead foliage projected along the sun onto the garden's
// horizontal plane. Broad gaps have a few narrow slivers of daylight beside
// them. Bake the pattern once, independent of screen size and plant growth.
function canopyGaps() {
  const width = 320, height = 96
  const pixels = new Uint8Array(width * height)
  const gaps = [
    // projected x, z, width, reach, transmission
    [-3.88, -2.1, 0.56, 1.65, 0.62], [-3.32, -1.7, 0.11, 1.36, 0.84],
    [-2.64, -2.7, 0.29, 1.4, 0.86], [-2.16, -2.2, 0.11, 1.2, 0.72], [-1.4, -1, 0.29, 1.06, 0.66],
    [-0.69, -2.1, 0.36, 1.55, 0.5], [0.02, -1.75, 0.12, 1.45, 0.76],
    [0.49, -2.5, 0.25, 1.57, 0.94], [0.86, -2.5, 0.075, 1.26, 0.8], [1.73, -1.35, 0.74, 1.5, 0.52],
    [2.67, -3.1, 0.22, 1.32, 0.68], [3.7, -1.8, 0.47, 2.26, 0.73],
    [4.42, -2.25, 0.17, 1.48, 0.67], [5.39, -2.3, 0.17, 1.68, 0.64], [5.92, -1.58, 0.34, 1.62, 0.75],
    [-4.18, 1.25, 0.41, 0.55, 0.65], [-3.1, 0.48, 0.27, 0.46, 0.73],
    [-1.12, 0.95, 0.32, 0.74, 0.76], [-0.46, 1.17, 0.24, 0.47, 0.82],
    [1.32, 0.45, 0.59, 0.43, 0.62], [3.7, 1.33, 0.61, 0.76, 0.72],
  ]
  for (let j = 0; j < height; j++) {
    const z = (j + 0.5) * 10 / height - 7
    for (let i = 0; i < width; i++) {
      const x = ((i + 0.5) / width - 0.5) * 18
      // Streaks follow a slight diagonal across the canopy.
      const u = x - 0.15*z + 0.038*Math.sin(5*z+2*x) + 0.02*Math.cos(11*z-7*x)
      let open = 0
      for (const gap of gaps) {
        const dx = (u-gap[0])/gap[2]
        if (Math.abs(dx) > 2.3) continue
        const r2 = dx*dx + ((z-gap[1])/gap[3])**2
        if (r2 < 5) open += gap[4]*Math.exp(-r2)
      }
      const flecks = 0.85 + 0.1*Math.sin(19*x+4*z) + 0.05*Math.cos(35*x-12*z)
      pixels[j*width+i] = Math.round(255*Math.min(1, open*flecks))
    }
  }
  const map = new T.DataTexture(pixels, width, height, T.RedFormat)
  map.magFilter = map.minFilter = T.LinearFilter
  map.needsUpdate = true
  return map
}

// Undo the resting pitch shared by all the garden meshes. An orthographic
// camera has one common viewing direction for all pixels, even when tilted.
export function gardenAir(sun: T.DirectionalLight) {
  const bed = new T.Matrix4().makeRotationX(restingTilt)
  const inverse = bed.clone().invert()
  const origin = new T.Matrix4()
  const direction = new T.Vector3()
  const projection = new T.Matrix4()
  const slope = new T.Vector2()
  const shadows = { value: null as T.Texture | null }
  const gaps = canopyGaps()
  const light = new T.Vector3()
  const mist = new T.Vector4(...daylight.Morning.haze)
  const shafts = new T.Vector4(...daylight.Morning.shafts)
  const weather = new T.Vector4(0, 0, 0, 0)
  const dusk = { value: 0 }, darkness = { value: 0 }, sunlight = { value: 1 }
  const seconds = { value: 0 }
  return {
    uniforms: {
      weather: { value: weather }, dusk, darkness, sunlight, seconds,
      mist: { value: mist }, shafts: { value: shafts },
      clipToBed: { value: origin }, sight: { value: direction },
      bedToShadow: { value: projection }, sunSlope: { value: slope },
      gaps: { value: gaps }, shadowDepth: shadows,
    },
    setLight({ from, to, t, night, conditions }: GardenLight) {
      const a = daylight[from], b = daylight[to]
      weather.copy(conditions)
      darkness.value = night
      dusk.value = T.MathUtils.lerp(Number(from === 'Blue hour'), Number(to === 'Blue hour'), t)
      const cloud = Math.max(0, weather.x), heat = Math.max(0, -weather.x)
      mist.fromArray(a.haze).lerp(new T.Vector4(...b.haze), t)
      const density = mist.w
      mist.lerp(new T.Vector4(.64, .75, .81, 0), cloud)
      mist.multiplyScalar(1 - .73*night - .29*dusk.value - .27*weather.z)
      mist.w = density*(1-.79*heat) + .043*cloud + .38*weather.y
      shafts.fromArray(a.shafts).lerp(new T.Vector4(...b.shafts), t)
      shafts.w *= (1 - cloud)**2 * (1 - .83*heat)
      sunlight.value = Math.min(1, shafts.w / .29)
    },
    update(camera: T.OrthographicCamera) {
      origin.multiplyMatrices(inverse, camera.matrixWorld).multiply(camera.projectionMatrixInverse)
      direction.set(0, 0, -1).transformDirection(camera.matrixWorld).transformDirection(inverse)
      light.subVectors(sun.position, sun.target.position).transformDirection(inverse)
      slope.set(light.x / light.y, light.z / light.y)
      projection.multiplyMatrices(sun.shadow.matrix, bed)
      shadows.value = sun.shadow.map?.texture ?? null
    },
    dispose() { gaps.dispose() },
  }
}

export const mistShader = `
  #include <packing>
  uniform vec4 mist, shafts;
  uniform mat4 clipToBed, bedToShadow;
  uniform vec3 sight;
  uniform vec2 sunSlope;
  uniform sampler2D gaps, shadowDepth;

  ${weatherShader}

  float canopy(vec3 p) {
    vec2 opening = p.xz - p.y * sunSlope;
    return texture2D(gaps, opening / vec2(18.,10.) + vec2(.5,.7)).r;
  }

  // Integrate only the air between the viewer and the first visible surface.
  // The blurred meadow is a separate canvas, beyond the rear of the bed.
  vec4 gardenMist(vec4 colour, vec2 uv, float depth, float span) {
    vec3 eye = (clipToBed * vec4(uv*2.-1., -1., 1.)).xyz;
    // With only diffuse skylight, even dark greens reflect a little blue.
    if (dusk > 0.) {
      float luminance = dot(colour.rgb, vec3(.213, .715, .072));
      colour.rgb = mix(colour.rgb, vec3(.63, .85, 1.42)*luminance, .32*dusk);
    }
    if (depth < 1. && colour.a > 0.) {
      float cloud = max(0.,weather.x);
      float heat = max(0.,-weather.x);
      float grey = dot(colour.rgb, vec3(.213,.715,.072));
      colour.rgb = mix(colour.rgb, grey*vec3(.86,.99,1.08), cloud*.29);
      colour.rgb *= 1. - .21*weather.z + .1*heat;
      if (weather.w > 0.) {
        vec3 hit = eye + sight * (depth * span);
        colour.rgb = beads(colour.rgb, hit, units.x);
      }
    }
    // Continue the light through the same openings onto leaf and stone.
    if (shafts.a > 0. && depth < 1. && colour.a > 0.) {
      vec3 hit = eye + sight * (depth * span);
      vec3 projected = (bedToShadow * vec4(hit,1.)).xyz;
      float blocker = unpackRGBAToDepth(texture2D(shadowDepth, projected.xy));
      float pool = canopy(hit) * smoothstep(-.006, -.0009, blocker - projected.z);
      colour.rgb += sunlight * pool * vec3(.38, .32, .19) * colour.rgb * (1.-colour.rgb);
    }
    float start = max(0., (eye.z - .85) / -sight.z);
    float farEdge = (eye.z + 4.8) / -sight.z;
    float end = mix(farEdge, min(depth * span, farEdge), colour.a);
    if (end <= start) return colour;

    float stepSize = (end - start) / 8.;
    vec3 delta = sight * stepSize;
    // Stagger the samples to soften the steps in a trunk's long shadow.
    vec3 hash = fract(gl_FragCoord.xyx * vec3(.1031, .1030, .0973));
    hash += dot(hash, hash.yzx + 33.33);
    float jitter = fract((hash.x + hash.y)*hash.z);
    vec3 p = eye + sight * (start + (.4 + .2*jitter) * stepSize);
    vec3 shadow = (bedToShadow * vec4(p,1.)).xyz;
    vec3 shadowStep = mat3(bedToShadow) * delta;
    float air = 0., lit = 0.;
    for (int i = 0; i < 8; i++) {
      float density = smoothstep(-.85, 2.7, -p.z)
                    * smoothstep(-1.3, .25, p.y) * (1.-smoothstep(3.1, 5., p.y));
      air += density;
      if (shafts.a > 0.) {
        float blocker = unpackRGBAToDepth(texture2D(shadowDepth, shadow.xy));
        lit += density * canopy(p) * smoothstep(-.002, .002, blocker - shadow.z);
      }
      p += delta;
      shadow += shadowStep;
    }
    float haze = air * stepSize * mist.a;
    float beams = lit * stepSize * shafts.a;
    float total = haze + beams;
    vec3 tint = (mist.rgb*haze + shafts.rgb*beams) / max(total,.0001);
    return mix(colour, vec4(tint,1.), 1.-exp(-total));
  }
`
