import * as T from 'three'
import { daylight } from './gardenHour.ts'
import { gardenAir, mistShader } from './gardenMist.ts'
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js'

// Project sunlight across the bed. The shadow map is fixed in world space
// and refreshed by growth or a change of sunlight, never by a change in viewpoint.
export function gardenSun(light: T.DirectionalLight, shadows: T.WebGLRenderer['shadowMap']) {
  const { shadow } = light
  const previous = {
    camera: shadow.camera, radius: shadow.radius,
    intensity: shadow.intensity, bias: shadow.bias,
  }
  const filter = shadows.type
  const position = light.position.clone()
  const size = shadow.mapSize.clone()
  function resize(w: number, h: number) {
    shadow.mapSize.set(w, h)
    shadow.map?.setSize(w, h)
    shadow.mapPass?.setSize(w, h)
    shadow.needsUpdate = true
  }
  // Filter depth comparisons locally. Averaging depth across the whole
  // silhouette loses the shadows of individual grass blades and leaflets.
  shadows.type = T.PCFShadowMap
  light.position.fromArray(daylight.Morning.position)
  shadow.camera = new T.OrthographicCamera(-7, 7, 7.65, -7.65, 0.1, 21)
  shadow.radius = 1.7
  shadow.intensity = daylight.Morning.shadow
  shadow.bias = -0.00085
  resize(1024, 1024)
  return () => {
    shadows.type = filter
    light.position.copy(position)
    Object.assign(shadow, previous)
    resize(size.x, size.y)
  }
}

// A single colour and depth draw preserves the fine edges of grass. Sample
// short opposing rays in that depth buffer to estimate local sky occlusion.
// A flat slope cancels itself. Distant layers and the painted sky contribute
// nothing, so a flower held well above a stone can't outline it in black.
export function gardenShade(sun: T.DirectionalLight) {
  const air = gardenAir(sun)
  const target = new T.WebGLRenderTarget(1, 1, {
    colorSpace: T.SRGBColorSpace, samples: 4, depthTexture: new T.DepthTexture(1, 1),
  })
  const size = new T.Vector2()
  const units = new T.Vector2()
  const material = new T.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: {
      image: { value: target.texture }, depths: { value: target.depthTexture },
      units: { value: units }, ...air.uniforms,
    },
    vertexShader: `
      varying vec2 coord;
      void main() {
        coord = uv;
        gl_Position = vec4(position, 1.);
      }
    `,
    fragmentShader: `
      uniform sampler2D image, depths;
      uniform vec2 units; // world distance per pixel, depth span
      varying vec2 coord;
      ${mistShader}
      float elevation(vec2 uv, float centre, float radius) {
        float dz = (centre - texture2D(depths, uv).x) * units.y;
        float near = 1. - smoothstep(.055, .24, abs(dz));
        return near * dz * inversesqrt(radius * radius + dz * dz);
      }
      void main() {
        vec4 colour = texture2D(image, coord);
        float centre = texture2D(depths, coord).x;
        if (centre < 1. && colour.a > 0.) {
          vec2 pixel = 1. / vec2(textureSize(depths, 0));
          float shade = 0.;
          vec2 direction = vec2(1., 0.);
          for (int i = 0; i < 8; i++) {
            // Alternating distances cover narrow creases and wider pockets.
            float reach = .027 + .074 * mod(float(i), 2.);
            vec2 offset = round(direction * max(1., reach / units.x));
            float radius = length(offset) * units.x;
            vec2 stepUV = offset * pixel;
            float pair = elevation(coord + stepUV, centre, radius)
                       + elevation(coord - stepUV, centre, radius);
            shade += max(0., pair - .055);
            direction = mat2(.92388,.38268,-.38268,.92388) * direction;
          }
          colour.rgb *= exp(-shade * vec3(.105, .094, .078));
        }
        // The canvas is composited over a separate canopy. Preserve coverage
        // at antialiased edges and the translucent far bank.
        colour.rgb /= max(colour.a, .001);
        gl_FragColor = sRGBTransferOETF(colour);
        gl_FragColor.rgb *= colour.a;
        gl_FragColor = gardenMist(gl_FragColor, coord, centre, units.y);
        gl_FragColor = gardenWeather(gl_FragColor, coord, centre, units.y, units.x);
      }
    `,
  })
  const quad = new FullScreenQuad(material)
  let triangles = 0
  return {
    setLight: air.setLight,
    rain(renderer: T.WebGLRenderer, time: number) {
      air.uniforms.seconds.value = time
      quad.render(renderer)
    },
    get triangles() { return triangles },
    render(renderer: T.WebGLRenderer, scene: T.Scene, camera: T.OrthographicCamera, time: number, output: T.WebGLRenderTarget | null = null) {
      air.uniforms.seconds.value = time
      renderer.getDrawingBufferSize(size)
      target.setSize(size.x, size.y)
      units.set((camera.top - camera.bottom) / size.y, camera.far - camera.near)
      renderer.setRenderTarget(target)
      renderer.render(scene, camera)
      air.update(camera)
      triangles = renderer.info.render.triangles
      output?.setSize(size.x,size.y)
      renderer.setRenderTarget(output)
      quad.render(renderer)
      if (output) renderer.setRenderTarget(null)
    },
    dispose() {
      air.dispose()
      quad.dispose()
      material.dispose()
      target.dispose()
    },
  }
}
