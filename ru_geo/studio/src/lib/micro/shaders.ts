// GLSL for the micro world: translucent cells (fresnel "subsurface" look), swimming sperm (travelling tail wave on the GPU),
// fluid backdrop (deep teal gradient + animated caustics + light shafts), bokeh floaters (defocus by distance to focus plane).
export const NOISE = /* glsl */ `
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),u.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*vnoise(p); p*=2.03; a*=.5; } return s; }
`;

export const SPERM_VERT = /* glsl */ `
uniform float uTime; uniform float uFreq; uniform float uAmp;
attribute float aPhase; attribute float aFade; attribute float aHi;
varying vec3 vN; varying vec3 vV; varying float vFade; varying float vHi; varying vec3 vLocal; varying float vU; varying float vDepth;
void main(){
  vec3 p = position; vec3 n = normal;
  float u = clamp((-p.x - 0.22) / 5.3, 0., 1.);
  float ph = uTime * uFreq + aPhase;
  float k = 2.3;
  float amp = uAmp * pow(u, 1.15);
  float s = sin(k * (-p.x) - ph);
  float c = cos(k * (-p.x) - ph);
  p.y += amp * s + 0.05 * sin(-ph);          // planar beat + small head yaw
  p.z += 0.28 * amp * c;                     // slight helical component
  float slope = amp * k * c;
  n = normalize(vec3(n.x + slope * n.y, n.y, n.z));
  vLocal = position; vU = u;
  vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.);
  vec4 mv = viewMatrix * wp;
  vN = normalize(normalMatrix * mat3(instanceMatrix) * n);
  vV = -mv.xyz; vFade = aFade; vHi = aHi; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

export const CELL_FRAG = /* glsl */ `
uniform vec3 uCore; uniform vec3 uRim; uniform vec3 uWarm; uniform vec3 uHiCol; uniform float uOpacity; uniform vec3 uFog; uniform vec2 uFogR;
varying vec3 vN; varying vec3 vV; varying float vFade; varying float vHi; varying vec3 vLocal; varying float vU; varying float vDepth;
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(vV);
  float ndv = abs(dot(N, V));
  float fr = pow(1. - ndv, 2.4);
  // head: acrosome cap (front) lighter, nucleus (middle) denser, midpiece warmer; tail thin & bright rim
  float head = 1. - smoothstep(0.16, 0.32, -vLocal.x);
  float cap = smoothstep(0.0, 0.22, vLocal.x) * head;
  float mid = smoothstep(0.2, 0.3, -vLocal.x) * (1. - smoothstep(0.7, 0.8, -vLocal.x));
  vec3 core = mix(uCore * 0.9, uCore * 1.35, cap) + head * 0.12;
  core = mix(core, uWarm * 0.7, mid * 0.07);
  vec3 col = mix(core, uRim, fr);
  col += uWarm * pow(max(N.y, 0.), 3.) * 0.35 * (0.4 + fr);   // warm key from above (amber accent)
  col += vec3(1.) * pow(fr, 6.) * 0.5;
  col = mix(col, uHiCol, vHi * 0.35 * (0.3 + fr));
  float a = (0.5 + 0.5 * fr) * (head > 0.5 ? 1. : 0.95 - 0.3 * vU);
  float fog = smoothstep(uFogR.x, uFogR.y, vDepth);
  col = mix(col, uFog, fog * 0.75);
  col += uRim * head * 0.35 * fog;                       // far heads still sparkle (crowd reads as points of light)
  a *= vFade * uOpacity * (1. + vHi * 0.4) * (1. - 0.45 * fog);
  gl_FragColor = vec4(col * (1. + vHi * 0.6), clamp(a, 0., 1.));
}`;

/** Generic translucent cell / membrane (spheres: egg, morula blastomeres, corona cells). */
export const MEMBRANE_VERT = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = -mv.xyz; vP = position; gl_Position = projectionMatrix * mv; }`;
export const MEMBRANE_FRAG = /* glsl */ `
uniform vec3 uCore; uniform vec3 uRim; uniform vec3 uWarm; uniform float uOpacity; uniform float uGrain; uniform float uTime; uniform float uPow; uniform float uBase;
varying vec3 vN; varying vec3 vV; varying vec3 vP;
${NOISE}
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(vV);
  float fr = pow(1. - abs(dot(N, V)), uPow);
  float g = fbm(vP.xy * 6. + vP.z * 3. + uTime * 0.05);
  vec3 col = mix(uCore * (0.6 + uGrain * g), uRim, fr);
  col += uWarm * pow(max(N.y * 0.7 + N.x * 0.3, 0.), 2.5) * 0.45;
  float lam = max(dot(N, normalize(vec3(-0.45, 0.7, 0.55))), 0.);
  col *= mix(1., 0.45 + 0.9 * lam, clamp(uBase * 1.6, 0., 1.));      // solid cells get real volume shading
  float a = (uBase + (1. - uBase) * fr + uGrain * 0.25 * g) * uOpacity;
  gl_FragColor = vec4(col, clamp(a, 0., 1.));
}`;

export const BACKDROP_VERT = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.); }`;
export const BACKDROP_FRAG = /* glsl */ `
uniform float uTime; uniform vec3 uDeep; uniform vec3 uFluid; uniform vec3 uHaze; uniform vec3 uWarm; uniform vec2 uShift; uniform float uCaustic; uniform float uWarmAmt;
varying vec2 vUv;
${NOISE}
float caustic(vec2 p, float t){
  vec2 q = p; float c = 0.;
  for (int i = 0; i < 3; i++) { q += vec2(sin(q.y * 1.7 + t), cos(q.x * 1.3 - t * 0.8)) * 0.45; c += 1. / (1. + 18. * abs(sin(q.x * 2.1) * sin(q.y * 2.3))); }
  return c / 3.;
}
void main(){
  vec2 uv = vUv; vec2 p = (uv - 0.5) * vec2(1.7778, 1.) + uShift;
  float r = length((uv - vec2(0.42, 0.38)) * vec2(1.6, 1.));
  vec3 col = mix(uHaze, uFluid, smoothstep(0., 0.55, r));
  col = mix(col, uDeep, smoothstep(0.45, 1.15, r));
  float n = fbm(p * 2.2 + vec2(uTime * 0.02, 0.));
  col *= 0.85 + 0.3 * n;
  float cs = caustic(p * 3.2, uTime * 0.35);
  col += uHaze * 2.4 * pow(cs, 2.2) * uCaustic * (1. - smoothstep(0.2, 1.0, r));
  // two soft light shafts from the top-left (amber + cyan)
  float sh = smoothstep(0.18, 0., abs(dot(uv - vec2(0.18, 1.1), normalize(vec2(0.55, 1.))) ) - 0.0);
  float sh2 = smoothstep(0.12, 0., abs(dot(uv - vec2(0.42, 1.1), normalize(vec2(0.45, 1.)))));
  col += uWarm * sh * 0.10 * uWarmAmt * (0.7 + 0.3 * n) + uHaze * sh2 * 0.12;
  gl_FragColor = vec4(col, 1.);
}`;

export const BOKEH_VERT = /* glsl */ `
uniform float uFocus; uniform float uBlur; uniform float uSize; uniform float uTime;
attribute float aSize; attribute vec3 aColor; attribute float aSeed;
varying vec3 vCol; varying float vSoft; varying float vA;
void main(){
  vec3 p = position + vec3(sin(uTime * 0.3 + aSeed * 6.) * 0.15, cos(uTime * 0.25 + aSeed * 9.) * 0.12, 0.);
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  float d = -mv.z;
  float coc = abs(d - uFocus) * uBlur;                 // circle of confusion
  gl_PointSize = clamp(uSize * aSize / d * 60. + coc * 26., 2., 260.);
  vSoft = clamp(coc * 0.6, 0.05, 1.); vA = 1. / (1. + coc * coc * 1.6); vCol = aColor;
  gl_Position = projectionMatrix * mv;
}`;
export const BOKEH_FRAG = /* glsl */ `
varying vec3 vCol; varying float vSoft; varying float vA;
void main(){
  vec2 q = gl_PointCoord * 2. - 1.; float r = length(q);
  if (r > 1.) discard;
  float disc = 1. - smoothstep(1. - vSoft, 1., r);
  float ring = smoothstep(0.55, 0.95, r) * disc * 0.6 * vSoft;   // brighter bokeh rim
  float a = (disc * (0.25 + 0.75 * (1. - vSoft)) + ring) * vA;
  gl_FragColor = vec4(vCol, a);
}`;
