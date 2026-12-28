// The same material coordinates travel with the unfolding leaf. Each leaflet
// has a stable offset so the three clover markings differ without flickering.
export const leafSurface = `
  struct LeafSurface {
    vec3 pigment;
    vec3 vein;
    float midrib;
    float sideVeins;
    float relief;
    float mottling;
    float sheen;
    float chevron;
    #ifdef STUDY_NETWORK
      float network;
    #endif
  };
  uniform LeafSurface surface;
  uniform float leaflet;

  float fleck(vec2 cell) {
    vec3 p = fract(cell.xyx * vec3(.1031,.1030,.0973));
    p += dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }

  float pigmentNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f*f*(3.-2.*f);
    return mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),
               mix(fleck(i+vec2(0.,1.)),fleck(i+1.),f.x),f.y)-.5;
  }

  #ifdef STUDY_NETWORK
    uniform float bladeLength;

    // Fine veins follow the boundaries between irregular cells. Work in
    // resting distances, so opening the halves never slides the network.
    float veinNetwork(float x, float t, vec3 grain) {
      vec2 p = vec2(sign(x)*blade.y, t*bladeLength)*surface.network;
      p += .26*grain.xy;
      vec2 cell = floor(p);
      vec2 local = fract(p);
      float first = 8., second = 8.;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 offset = vec2(float(i),float(j));
          vec2 id = cell+offset;
          vec2 centre = .16 + .68*vec2(fleck(id),fleck(id+19.7));
          vec2 delta = offset + centre - local;
          float d = dot(delta,delta);
          second = min(second,max(first,d));
          first = min(first,d);
        }
      }
      float width = .048 + .55*length(fwidth(p));
      float line = 1.-smoothstep(0.,width,second-first);
      return line*(.15+.85*smoothstep(.22,.94,abs(x)))*(.048/width);
    }
  #endif

  // Use blade-space distances so wide lobes don't stretch the grain.
  vec3 skinGrain(float x, float t) {
    #ifdef STUDY_PINNAE
      vec2 p = vec2(x*.126 + blade.z*7.,t*.74 + blade.z*2.7);
    #elif defined(STUDY_PARALLEL)
      vec2 p = vec2(x*.31,t*.48);
    #elif defined(STUDY_FORKS)
      vec2 p = vec2(sin(x*1.06),cos(x*1.06))*blade.y;
    #elif defined(STUDY_FAN)
      vec2 p = vec2(sin(x*2.35),cos(x*2.35))*blade.y;
    #else
      vec2 p = vec2(sign(x)*blade.y*.55,t*1.78);
    #endif
    p += vec2(3.21+leaflet*1.74,2.38-leaflet*.87);
    float broad = pigmentNoise(p*4.5);
    float patches = pigmentNoise(p*17.+broad);
    float grain = pigmentNoise(p*63.+patches);
    float dots = pigmentNoise(p*142.);
    return vec3(broad+.53*patches+.22*grain,patches+.58*grain,grain+.65*dots);
  }

  vec3 leafColour(vec3 grain, float x, float t, float rib, float lateral, float fineLines,
                  float edge, float sun, float back, float spec, float rim) {
    vec3 pigment = surface.pigment;
    float ax = abs(x);
    float marks = grain.x*surface.mottling;
    pigment *= 1. + marks*vec3(.62,.44,.21) + grain.z*.066;
    pigment += vec3(.048,.038,.003)*smoothstep(.45,1.,ax);

    #ifdef STUDY_PINNAE
      pigment *= .81 + .48*blade.z + .08*sin(41.*blade.z);
    #elif defined(STUDY_PARALLEL)
      pigment *= .72 + .43*t + .052*sin(68.*x);
    #elif defined(STUDY_WINDOWS)
      pigment *= 1.03 - .25*ax*ax + .09*sin(blade.x*6.283);
    #elif defined(STUDY_WAX)
      float bloom = smoothstep(.46,1.,ax)*.53 + smoothstep(.78,.97,t)*.26;
      pigment = mix(pigment,vec3(.77,.85,.82),bloom);
      float warmth = max(smoothstep(.88,1.,ax)*.76, smoothstep(.925,.997,t));
      pigment = mix(pigment,vec3(.975,.88,.665),warmth);
    #endif

    // A soft broken crescent follows the fold on either side of the midrib.
    float band = abs(t - .59 + .23*ax + grain.x*.058 + grain.y*.042);
    float crescent = (1.-smoothstep(.012,.098,band))*(1.-smoothstep(.64,.99,ax));
    pigment = mix(pigment,vec3(.86,.91,.53),surface.chevron*crescent*clamp(.65+grain.y,0.,1.));

    float mainLine = surface.midrib*rib;
    #ifdef STUDY_NETWORK
      fineLines = 1.65*veinNetwork(x,t,grain);
    #endif
    float branches = surface.sideVeins*(lateral+.34*fineLines);
    vec3 albedo = mix(pigment,surface.vein,clamp(max(mainLine,branches),0.,1.));
    albedo += vec3(.1,.085,.014)*edge*(.5+surface.sheen);
    float wrap = .68 + .52*sun + .32*back;
    vec3 gloss = vec3(.38,.47,.29)*surface.sheen*spec*(1.+grain.z*.24);
    return albedo*wrap + gloss + vec3(.06,.085,.024)*rim;
  }
`
