// Work in garden coordinates so drops follow the bed through a pan or tilt.
// Use the depth already resolved for mist to hide rain behind nearer plants.
export const weatherShader = `
  uniform vec4 weather;
  uniform float seconds, dusk, darkness, sunlight;

  vec3 gardenNoise(vec3 cell) {
    vec3 p = fract(cell * vec3(.1031,.1030,.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx)*p.zyx);
  }

  // Small beads pick up a bright sky reflection and focus light on the
  // opposite rim. The three-dimensional lattice keeps them fixed on leaves.
  vec3 beads(vec3 rgb, vec3 hit, float pixel) {
    vec3 p = hit * 10.;
    vec3 seed = gardenNoise(floor(p));
    vec3 offset = fract(p) - (.22 + .56*seed);
    float radius = .075 + .115*seed.y;
    float d = length(offset) / radius;
    float edge = min(.85, 6.*pixel/radius);
    float green = smoothstep(.005, .07, rgb.g - min(rgb.r, rgb.b));
    float wet = green * weather.w * (1.-smoothstep(1.-edge, 1.+edge, d));
    vec2 uv = offset.xy / radius;
    float glint = 1.-smoothstep(.06, .55+edge, length(uv - vec2(-.26,.31)));
    float rim = smoothstep(.36, 1., d) * max(0., -uv.y);
    vec3 drop = rgb*.57 + vec3(.78,.93,1.) * (.11 + .85*glint + .54*rim) * (1.-.6*darkness);
    return mix(rgb, drop, wet);
  }

  float rainLayer(vec3 eye, float distance, float z, float speed, float pixel) {
    float along = (eye.z - z) / -sight.z;
    if (along > distance) return 0.;
    vec2 point = eye.xy + sight.xy * along;
    if (point.y < -1.5) return 0.;
    point.x -= .135*point.y;
    float lane = floor(point.x * 6.);
    vec3 drift = gardenNoise(vec3(lane,z,2.1));
    float fall = point.y + seconds * speed * (.76 + .42*drift.y);
    vec2 cell = vec2(point.x * 6., fall*.72 + drift.x);
    vec3 seed = gardenNoise(vec3(floor(cell), z));
    vec2 local = fract(cell) - vec2(.15 + seed.x*.7, .5);
    float width = max(pixel*.82, .003) * 6.;
    float streak = 1. - smoothstep(0., width, abs(local.x));
    streak *= 1. - smoothstep(.01, .045 + .075*seed.y, abs(local.y));
    return streak * (.25 + .75*seed.z);
  }

  vec4 gardenWeather(vec4 colour, vec2 uv, float depth, float span, float pixel) {
    vec3 eye = (clipToBed * vec4(uv*2.-1., -1., 1.)).xyz;
    if (weather.z > 0.) {
      float distance = depth*span;
      float rain = .22*rainLayer(eye, distance, -2.6, 4.1, pixel)
                 + .33*rainLayer(eye, distance, -.2, 5.3, pixel)
                 + .46*rainLayer(eye, distance, 2.4, 6.7, pixel);
      colour = mix(colour, vec4(vec3(.79,.91,1.)*(1.-.57*darkness),1.), rain*weather.z);
    }
    return colour;
  }
`
