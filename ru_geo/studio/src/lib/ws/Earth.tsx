import { ThreeCanvas } from "@remotion/three";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile } from "remotion";
import { CameraRig, Cam, project } from "../three/CameraRig";
import { CITIES } from "./data/russia";

/**
 * SIGNATURE DEVICE «terminator over Russia»: a real-feeling Earth (NASA Blue Marble day + Black Marble night, PD) with the
 * day/night line computed for 21 December at a given UTC hour, warm twilight band, atmosphere rim, and our 173 Russian cities
 * (calc/sun_final.json) as glowing dots: a city is "lit" (warm) once its sunrise has passed at the current clock, else cool blue.
 *   <EarthScene utc={5.25} cam={{ lat: 58, lon: 40, dist: 2.2, tlat: 58, tlon: 40 }}>{overlays}</EarthScene>
 * Overlays: earthToScreen(lat, lon, cam) gives the 2D pixel position (same projection) → pin labels / clock faces on cities.
 * Coordinates: Earth fixed, radius 1; the camera moves (the sun direction is in Earth coordinates).
 */
export type EarthCam = { lat: number; lon: number; dist: number; tlat?: number; tlon?: number; tdist?: number; fov?: number; roll?: number };
const D2R = Math.PI / 180;
/** lat/lon → xyz matching THREE.SphereGeometry's equirectangular UVs. */
export const ll2v = (lat: number, lon: number, r = 1): [number, number, number] => {
  const phi = (lon + 180) * D2R, c = Math.cos(lat * D2R);
  return [-Math.cos(phi) * c * r, Math.sin(lat * D2R) * r, Math.sin(phi) * c * r];
};
export const toCam = (c: EarthCam): Cam => ({
  pos: ll2v(c.lat, c.lon, c.dist), target: ll2v(c.tlat ?? c.lat, c.tlon ?? c.lon, c.tdist ?? 0), fov: c.fov ?? 30, roll: c.roll ?? 0,
});
export const earthToScreen = (lat: number, lon: number, cam: EarthCam, h = 0.004) => {
  const p = project(ll2v(lat, lon, 1 + h), toCam(cam));
  // visible if on the camera-facing hemisphere
  const v = ll2v(lat, lon, 1), cp = ll2v(cam.lat, cam.lon, cam.dist);
  const dot = v[0] * (cp[0] - v[0]) + v[1] * (cp[1] - v[1]) + v[2] * (cp[2] - v[2]);
  return { ...p, visible: dot > 0 };
};
/** Sun direction (Earth frame) on 21 Dec for a UTC decimal hour (declination −23.44°, equation of time ≈ +2 min ignored). */
export const sunDir = (utc: number) => new THREE.Vector3(...ll2v(-23.44, (12 - utc) * 15));

const texCache = new Map<string, Promise<THREE.Texture>>();
/** Loads a texture and re-renders once it is decoded (rendering waits via delayRender), so the first frame is never black. */
function useTex(path: string, srgb = true) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const [handle] = useState(() => delayRender(`tex ${path}`, { timeoutInMilliseconds: 60000 }));
  useEffect(() => {
    if (!texCache.has(path)) texCache.set(path, new THREE.TextureLoader().loadAsync(staticFile(path)).then((t) => {
      t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; return t; }));
    texCache.get(path)!.then((t) => setTex(t)).catch(() => continueRender(handle));
  }, [path]);
  return [tex, handle] as const;
}

const VERT = `varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){ vUv = uv; vN = normalize(position); vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = `uniform sampler2D uDay; uniform sampler2D uNight; uniform vec3 uSun; uniform float uNightBoost; uniform float uDayGain;
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){
  float ndl = dot(normalize(vN), normalize(uSun));
  vec3 day = texture2D(uDay, vUv).rgb * uDayGain;
  float sea = smoothstep(0.10, 0.02, max(max(day.r, day.g), day.b) - day.b*0.6);
  vec3 nl = texture2D(uNight, vUv).rgb;
  float lights = pow(max(nl.r, max(nl.g, nl.b)), 1.6) * uNightBoost;
  vec3 nightBase = mix(vec3(0.010,0.026,0.060), vec3(0.016,0.040,0.085), 0.5 + 0.5*vN.y) + day * 0.045;
  vec3 night = nightBase + vec3(1.0,0.72,0.38) * lights;
  float dayAmt = smoothstep(-0.10, 0.12, ndl);
  vec3 lit = day * (0.25 + 0.95 * clamp(ndl*1.4+0.15, 0., 1.));
  vec3 col = mix(night, lit, dayAmt);
  // warm twilight band along the terminator
  float band = exp(-pow((ndl - 0.01) / 0.055, 2.0));
  col += vec3(1.0, 0.52, 0.20) * band * 0.40;
  // specular glint on the sea (day side)
  vec3 V = normalize(cameraPosition - vW); vec3 H = normalize(normalize(uSun) + V);
  col += vec3(1.0,0.85,0.6) * pow(max(dot(normalize(vN), H), 0.), 60.) * 0.35 * dayAmt * (1.-sea*0.0);
  gl_FragColor = vec4(col, 1.);
}`;
const AVERT = `varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(position); vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const AFRAG = `uniform vec3 uSun; varying vec3 vN; varying vec3 vW;
void main(){ vec3 V = normalize(cameraPosition - vW); float rim = 1. - abs(dot(V, normalize(vN)));
  float ndl = dot(normalize(vN), normalize(uSun));
  vec3 c = mix(vec3(0.10,0.22,0.45), vec3(0.35,0.62,1.0), smoothstep(-0.2, 0.3, ndl));
  c += vec3(1.0,0.5,0.2) * exp(-pow(ndl/0.12,2.)) * 0.6;
  float a = pow(rim, 3.0) * (0.25 + 0.75*smoothstep(-0.35, 0.2, ndl));
  gl_FragColor = vec4(c, a); }`;

const DOT_V = `attribute float aSize; attribute float aLit; varying float vLit; uniform float uScale;
void main(){ vLit = aLit; vec4 mv = modelViewMatrix * vec4(position,1.); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`;
const DOT_F = `varying float vLit; uniform vec3 uWarm; uniform vec3 uCool;
void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard;
  float core = smoothstep(0.18, 0.0, r); float halo = smoothstep(0.5, 0.0, r);
  vec3 c = mix(uCool, uWarm, vLit); float a = mix(0.55*core + 0.25*halo, core + 0.65*pow(halo,1.6), vLit);
  gl_FragColor = vec4(c * (0.6 + 0.8*core), a); }`;

const Globe: React.FC<{ utc: number; nightBoost: number; dayGain: number }> = (p) => {
  const [day, h1] = useTex("ws/img/earth_day.jpg"), [night, h2] = useTex("ws/img/earth_night.jpg");
  return day && night ? <GlobeMesh {...p} day={day} night={night} handles={[h1, h2]} /> : null;
};
const GlobeMesh: React.FC<{ utc: number; nightBoost: number; dayGain: number; day: THREE.Texture; night: THREE.Texture; handles: number[] }> = ({ utc, nightBoost, dayGain, day, night, handles }) => {
  const { advance, invalidate } = useThree() as any;
  // the canvas only renders on frame changes: force one render with the textures, then let Remotion take the frame
  useLayoutEffect(() => { invalidate(); try { advance(performance.now()); } catch {} requestAnimationFrame(() => handles.forEach((h) => continueRender(h))); }, []);
  const mat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG,
    uniforms: { uDay: { value: day }, uNight: { value: night }, uSun: { value: sunDir(utc) }, uNightBoost: { value: nightBoost }, uDayGain: { value: dayGain } } }), [day, night]);
  mat.uniforms.uSun.value = sunDir(utc); mat.uniforms.uNightBoost.value = nightBoost; mat.uniforms.uDayGain.value = dayGain;
  const amat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: AVERT, fragmentShader: AFRAG, uniforms: { uSun: { value: sunDir(utc) } },
    transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending }), []);
  amat.uniforms.uSun.value = sunDir(utc);
  return (
    <group>
      <mesh material={mat}><sphereGeometry args={[1, 256, 128]} /></mesh>
      <mesh material={amat} scale={1.035}><sphereGeometry args={[1, 96, 48]} /></mesh>
    </group>
  );
};

/** City dots: lit (warm) if sunrise (local clock, today's offsets, + `shift` hours) ≤ clock; polar-night cities stay cool. */
const Cities: React.FC<{ clockMsk?: number; shift: number; scale: number; localClock?: number }> = ({ clockMsk, shift, scale, localClock }) => {
  const { geo, mat } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(CITIES.flatMap((c) => ll2v(c.lat, c.lon, 1.003)), 3));
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(CITIES.map((c) => 10 + Math.sqrt(c.pop) * 0.55), 1));
    g.setAttribute("aLit", new THREE.Float32BufferAttribute(CITIES.map(() => 0), 1));
    const m = new THREE.ShaderMaterial({ vertexShader: DOT_V, fragmentShader: DOT_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uScale: { value: scale }, uWarm: { value: new THREE.Color("#FFC861") }, uCool: { value: new THREE.Color("#7FB2E8") } } });
    return { geo: g, mat: m };
  }, []);
  mat.uniforms.uScale.value = scale;
  const lit = geo.getAttribute("aLit") as THREE.BufferAttribute;
  CITIES.forEach((c, i) => {
    // clockMsk is Moscow clock; convert to the city's own clock via its offset (MSK = UTC+3)
    const local = localClock !== undefined ? localClock : clockMsk === undefined ? 99 : clockMsk + (c.off - 3); // localClock: every city at the same wall-clock time
    lit.setX(i, c.sr === null ? 0 : Math.max(0, Math.min(1, (local - (c.sr + shift)) * 12 + 0.5)));
  });
  lit.needsUpdate = true;
  return <points geometry={geo} material={mat} />;
};

const Stars: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry(); const p: number[] = [];
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 2500; i++) { const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, r = 60; const q = Math.sqrt(1 - u * u); p.push(q * Math.cos(t) * r, u * r, q * Math.sin(t) * r); }
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); return g;
  }, []);
  return <points geometry={geo}><pointsMaterial size={0.09} color="#9fb6d8" transparent opacity={0.55} sizeAttenuation /></points>;
};

export const EarthScene: React.FC<{
  utc: number; cam: EarthCam; clockMsk?: number; shift?: number; localClock?: number; nightBoost?: number; dayGain?: number; dots?: boolean; dotScale?: number;
  children?: React.ReactNode;
}> = ({ utc, cam, clockMsk, localClock, shift = 0, nightBoost = 2.8, dayGain = 1.0, dots = true, dotScale = 1, children }) => {
  const c = toCam(cam);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #061226 0%, #01040A 70%)" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>
        <CameraRig pos={c.pos} target={c.target} fov={c.fov} roll={c.roll} near={0.01} far={200} />
        <Stars />
        <Globe utc={utc} nightBoost={nightBoost} dayGain={dayGain} />
        {dots && <Cities clockMsk={clockMsk} localClock={localClock} shift={shift} scale={dotScale * 1.3} />}
      </ThreeCanvas>
      {children}
    </AbsoluteFill>
  );
};
