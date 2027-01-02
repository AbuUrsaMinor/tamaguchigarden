import * as T from 'three'
import { waterLevel } from '../botany/landscape.ts'
import { restingTilt } from './gardenCamera.ts'

const normal = new T.Vector3(0, Math.cos(restingTilt), Math.sin(restingTilt))
const plane = new T.Plane(normal, -waterLevel)

// Mirror the orthographic view about the tilted garden's water plane. Reverse
// the vertical axis to keep a right-handed camera. A point on the surface
// now projects to (u, 1-v) in the reflection, for any tilt, zoom or pan.
export function reflectCamera(camera: T.OrthographicCamera, mirror: T.OrthographicCamera) {
  mirror.copy(camera)
  mirror.position.addScaledVector(normal, -2*plane.distanceToPoint(camera.position))
  mirror.up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal).negate()
  mirror.lookAt(camera.getWorldDirection(new T.Vector3()).reflect(normal).add(mirror.position))
  mirror.updateMatrixWorld()
  // Use height above water for clip depth. This clips the submerged soil,
  // even for custom leaf shaders, and preserves depth order along every ray.
  const clip = plane.clone().applyMatrix4(mirror.matrixWorldInverse)
  const e = mirror.projectionMatrix.elements
  e[2] = clip.normal.x / 6
  e[6] = clip.normal.y / 6
  e[10] = clip.normal.z / 6
  e[14] = clip.constant / 6 - 1
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
}

const surfaceShader = `
  uniform sampler2D bankView, backdrop;
  uniform float seconds, skyWidth, slope;
  uniform vec2 span;
  uniform vec3 touch;
  varying vec2 uvScreen, ripple;
  varying vec3 lake;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx)*.1031);
    q += dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float grain(vec2 p) {
    vec2 i=floor(p), s=fract(p);
    s=s*s*(3.-2.*s);
    return mix(mix(hash(i),hash(i+vec2(1,0)),s.x),
      mix(hash(i+vec2(0,1)),hash(i+1.),s.x),s.y);
  }
  // A disturbance travels outwards with a fading train of smaller waves.
  vec3 drop(vec2 offset, float age, float speed, float reach) {
    float r = length(offset)+.016*(grain(offset*11.+age*.27)-.5);
    float crest = r-speed*age;
    float ring = sin(crest*56.) * smoothstep(-.39,-.06,crest)
      * (1.-smoothstep(-.04,.05,crest)) * (1.-smoothstep(.26,reach,r))
      * smoothstep(.0,.15,age);
    return vec3(ring*offset/max(.01,r),ring);
  }
  void main() {
    if (lake.z < 0.) discard;
    vec2 p = lake.xy;
    float t = seconds*.72;
    float d = max(0., p.y+.45);
    float open = smoothstep(.0,.45,lake.z);
    // Long undulations carry shorter cross-waves. The same coordinates
    // and clock run through the whole pond, including the screen joins.
    float swell = grain(p*vec2(1.9,5.3) + t*vec2(.17,-.38));
    vec2 q = p+vec2(.06,.12)*swell;
    float wave = grain(q*vec2(3.9,19.)+vec2(-.34,.84)*t);
    float chop = grain(q*vec2(8.,39.)+vec2(.55,-1.3)*t+wave);
    float fine = grain(p*vec2(18.,83.)+vec2(.35,1.9)*t+swell);
    vec2 bend = vec2(.62*wave+.38*swell, .56*wave+.31*chop+.13*fine)-.5;

    // Leave quiet intervals between small rings. Touches use world
    // positions so they can spread across a join between pond sections.
    float phase = hash(floor(ripple*11.));
    float age = mod(seconds+phase*6.,6.5+phase*3.);
    vec3 rings = drop(p-ripple,age,.27,.65);
    rings += 1.35*drop(p-touch.xy,seconds-touch.z,.71,1.56);
    bend += .32*rings.xy;

    vec2 shift = bend * vec2(.12,.36) * (.2+.8*open) * (.5+.65*smoothstep(.0,2.4,d));
    vec2 uv = vec2(uvScreen.x,1.-uvScreen.y) + shift/span;
    vec2 blur = vec2(.003,.007)*smoothstep(.0,2.,d)/span;
    vec4 reflected = texture2D(bankView,uv)*.5
      + .25*(texture2D(bankView,uv+blur)+texture2D(bankView,uv-blur));
    vec3 sky = texture2D(backdrop,vec2(.5+(uv.x-.5)*skyWidth,uv.y)).rgb;
    float path = exp(-12.*pow(abs(uv.x-.52+.11*(swell-.5)),2.));
    sky = mix(sky,vec3(.39,.66,.79),.61);
    sky += vec3(.38,.31,.16)*path*(.35+.65*chop);
    vec3 light = reflected.rgb + sky*(1.-reflected.a);

    // Darken the bank's contact with the water. At steeper viewing angles
    // more of the bed shows through and the reflection recedes.
    float fresnel = pow(1.-clamp(slope+.29*bend.y,.0,1.),3.);
    vec3 deep = vec3(.009,.058,.056);
    vec3 shallow = vec3(.095,.092,.032)*(.22+.78*grain(p*24.+wave*.25));
    vec3 water = mix(shallow,deep,smoothstep(.0,.7,lake.z));
    float reflectance = (.47+.74*fresnel)*(1.-.52*smoothstep(3.,7.,d));
    vec3 colour = mix(water,light*vec3(.78,.96,1.),reflectance);
    float spark = smoothstep(.75,.95,.43*chop+.37*wave+.20*fine+.073*path);
    colour += vec3(1.,.96,.79)*spark*(.16+.65*light.g+path*.39);
    colour += vec3(.22,.26,.24)*(.25+.89*chop)*pow(clamp(rings.z,0.,1.),5.);
    colour *= .46+.54*smoothstep(0.,.21,lake.z);
    colour += vec3(.26,.26,.18)*wave*(1.-smoothstep(.0,.027,lake.z));
    gl_FragColor = sRGBTransferOETF(vec4(colour,1.));
  }
`

// A change of viewpoint or planting refreshes both still images. In between,
// draw only a copy of the garden and the water behind its antialiased edges.
export function pondView(canvas: HTMLCanvasElement) {
  const bank = new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace})
  const still = new T.WebGLRenderTarget(1,1,{depthBuffer:false})
  const mirror = new T.OrthographicCamera()
  const sky = new T.CanvasTexture(canvas)
  sky.colorSpace = T.SRGBColorSpace
  sky.generateMipmaps = false
  sky.minFilter = T.LinearFilter
  const scene = new T.Scene()
  const copy = new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthWrite:false, depthTest:false,
    uniforms:{ garden:{value:still.texture} },
    vertexShader:`varying vec2 coord;
      void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D garden; varying vec2 coord;
      void main(){gl_FragColor=texture2D(garden,coord);}`,
  }))
  copy.frustumCulled = false
  const water = new T.Group()
  scene.add(copy,water)
  const uniforms = {
    bankView:{value:bank.texture}, backdrop:{value:sky}, seconds:{value:0},
    touch:{value:new T.Vector3(0,0,-10)}, span:{value:new T.Vector2()}, skyWidth:{value:1}, slope:{value:0},
  }
  const material = new T.ShaderMaterial({
    depthWrite:false, depthTest:false, transparent:true,
    blending:T.CustomBlending, blendSrc:T.OneMinusDstAlphaFactor, blendDst:T.OneFactor,
    uniforms,
    vertexShader:`
      attribute float depth;
      varying vec3 lake;
      varying vec2 uvScreen, ripple;
      void main(){
        lake=vec3(position.xz,depth);
        ripple=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        uvScreen=gl_Position.xy*.5+.5;
      }`,
    fragmentShader:surfaceShader,
  })
  return {
    still,
    disturb(x: number, z: number, time: number) {
      uniforms.touch.value.set(x,z,time)
    },
    refresh(renderer: T.WebGLRenderer, garden: T.Scene, camera: T.OrthographicCamera, skyWidth: number) {
      const hidden: T.Object3D[] = []
      water.clear()
      garden.traverseVisible(o => {
        if (o instanceof T.Mesh && o.name === 'water') {
          const surface = new T.Mesh(o.geometry,material)
          surface.matrixAutoUpdate = false
          surface.matrix.copy(o.matrixWorld)
          water.add(surface)
          hidden.push(o)
        } else if (o instanceof T.Points || (o instanceof T.Mesh && o.material instanceof T.MeshBasicMaterial)) {
          hidden.push(o)
        }
      })
      reflectCamera(camera,mirror)
      uniforms.span.value.set(camera.right-camera.left,camera.top-camera.bottom)
      uniforms.slope.value = -camera.getWorldDirection(new T.Vector3()).dot(normal)
      if (uniforms.skyWidth.value !== skyWidth) sky.needsUpdate = true
      uniforms.skyWidth.value = skyWidth
      bank.setSize(Math.ceil(still.width*.75), Math.ceil(still.height*.75))
      for (const o of hidden) o.visible = false
      try {
        renderer.setRenderTarget(bank)
        renderer.render(garden,mirror)
      } finally {
        renderer.setRenderTarget(null)
        for (const o of hidden) o.visible = true
      }
    },
    draw(renderer: T.WebGLRenderer, camera: T.OrthographicCamera, time: number) {
      uniforms.seconds.value = time
      renderer.render(scene,camera)
    },
    dispose() {
      bank.dispose()
      still.dispose()
      sky.dispose()
      copy.geometry.dispose()
      copy.material.dispose()
      material.dispose()
    },
  }
}
