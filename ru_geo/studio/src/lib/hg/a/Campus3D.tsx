// SP5 «Больница-город» (builder A, chapter 1): a hospital campus as a 3D mini-city in cool daylight. Three corpus blocks with
// rooftop signs (КРОВЬ 采血 / СНИМОК 放射 / КАССА 收费), a main building, trees, tiny instanced people, and a route line that is
// drawn block to block while an amber marker («вы») walks it. Frame-driven (pass f), no useFrame.
import React, { useMemo } from "react";
import * as THREE from "three";
import { interpolate } from "remotion";
import { CameraRig, type Cam } from "../../three/CameraRig";
import { GLSetup, StudioEnv } from "../../three/env";
import { ease } from "../../theme";
import { CJK, PERSONA, clamp } from "../theme";

function canvasTex(W: number, H: number, draw: (g: CanvasRenderingContext2D, W: number, H: number) => void) {
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!; draw(g, W, H);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Facade: white panels with blue-grey glass windows. */
function facade(cols: number, rows: number, tint = "#EEF1F4", seed = 3) {
  let st = seed * 9301 + 49297; const rnd = () => ((st = (st * 9301 + 49297) % 233280) / 233280);
  return canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = tint; g.fillRect(0, 0, W, H);
    const cw = W / cols, rh = H / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const lit = rnd() < 0.18;
      const grd = g.createLinearGradient(0, r * rh, 0, (r + 1) * rh);
      grd.addColorStop(0, lit ? "#cfe4f2" : "#6f8ea6"); grd.addColorStop(1, lit ? "#9fc3dc" : "#3f5a70");
      g.fillStyle = grd; g.fillRect(c * cw + cw * 0.14, r * rh + rh * 0.2, cw * 0.72, rh * 0.58);
    }
    g.fillStyle = "rgba(0,0,0,.08)"; for (let r = 0; r <= rows; r++) g.fillRect(0, r * rh - 2, W, 4);
  });
}

/** Rooftop sign texture: Russian word big + Chinese characters, coloured band. */
function signTex(ru: string, cn: string, col: string) {
  return canvasTex(1024, 360, (g, W, H) => {
    g.fillStyle = "#FFFFFF"; (g as any).roundRect(0, 0, W, H, 36); g.fill();
    g.fillStyle = col; (g as any).roundRect(0, 0, 70, H, [36, 0, 0, 36]); g.fill();
    g.fillStyle = "#14181F"; g.textBaseline = "middle"; g.textAlign = "left";
    g.font = "900 150px Montserrat, sans-serif"; g.fillText(ru, 110, H * 0.42);
    g.fillStyle = "#4a5360"; g.font = `700 82px ${CJK}`; g.fillText(cn, 116, H * 0.82);
  });
}

const Block: React.FC<{ pos: [number, number, number]; size: [number, number, number]; tex: THREE.Texture; roof?: string }> = ({ pos, size, tex, roof = "#d9dee4" }) => {
  const mats = useMemo(() => {
    const side = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.05 });
    const top = new THREE.MeshStandardMaterial({ color: roof, roughness: 0.9 });
    return [side, side, top, top, side, side];
  }, [tex, roof]);
  return <mesh position={[pos[0], pos[1] + size[1] / 2, pos[2]]} material={mats} castShadow receiveShadow><boxGeometry args={size} /></mesh>;
};

const Tree: React.FC<{ p: [number, number] }> = ({ p }) => (
  <group position={[p[0], 0, p[1]]}>
    <mesh position={[0, 0.12, 0]} castShadow><cylinderGeometry args={[0.03, 0.04, 0.24, 6]} /><meshStandardMaterial color="#6b5440" /></mesh>
    <mesh position={[0, 0.42, 0]} castShadow><icosahedronGeometry args={[0.24, 1]} /><meshStandardMaterial color="#6f9c5a" roughness={0.9} flatShading /></mesh>
  </group>
);

export type CampusStop = { ru: string; cn: string; col: string; pos: [number, number]; at: number };

export const Campus3D: React.FC<{ f: number; cam: Cam; stops: CampusStop[]; routeFrom?: number; routeTo?: number; walker?: boolean }> = ({ f, cam, stops, routeFrom = 0, routeTo = 120, walker = true }) => {
  const texA = useMemo(() => facade(8, 10), []), texB = useMemo(() => facade(6, 6, "#F2EEE8", 5), []), texMain = useMemo(() => facade(12, 14, "#EEF1F4", 7), []);
  const signs = useMemo(() => stops.map((s) => signTex(s.ru, s.cn, s.col)), [stops.map((s) => s.ru).join()]);
  const ground = useMemo(() => canvasTex(1024, 1024, (g, W, H) => {
    g.fillStyle = "#c9cfc4"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#9fb88d"; for (const [x, y, w, h] of [[40, 60, 300, 220], [640, 700, 320, 260], [60, 700, 260, 280], [700, 60, 280, 200]]) { (g as any).roundRect(x, y, w, h, 40); g.fill(); }
    g.strokeStyle = "#e9ebe6"; g.lineWidth = 70; g.beginPath(); g.moveTo(0, 520); g.lineTo(W, 520); g.moveTo(520, 0); g.lineTo(520, H); g.stroke();
    g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 4; g.setLineDash([24, 20]); g.beginPath(); g.moveTo(0, 520); g.lineTo(W, 520); g.moveTo(520, 0); g.lineTo(520, H); g.stroke();
  }), []);
  // route: entrance → each stop (polyline at y=0.03), revealed between routeFrom..routeTo; marker walks it
  const pts = useMemo(() => {
    const p: THREE.Vector3[] = [new THREE.Vector3(0, 0.04, 3.2)];
    stops.forEach((s) => { const last = p[p.length - 1]; p.push(new THREE.Vector3(last.x, 0.04, s.pos[1] + 0.9)); p.push(new THREE.Vector3(s.pos[0], 0.04, s.pos[1] + 0.9)); });
    return p;
  }, [stops.map((s) => s.pos.join()).join()]);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.1), [pts]);
  const prog = interpolate(f, [routeFrom, routeTo], [0.001, 1], { ...clamp, easing: ease.inOut });
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 200, 0.035, 8, false), [curve]);
  const total = tube.index ? tube.index.count : 0;
  tube.setDrawRange(0, Math.floor(total * prog / 6) * 6);
  const mp = curve.getPointAt(prog);
  // tiny people: instanced capsules wandering on the paths
  const people = useMemo(() => {
    const g = new THREE.CapsuleGeometry(0.025, 0.07, 3, 6); const m = new THREE.MeshStandardMaterial({ color: "#5b6573", roughness: 0.8 });
    const im = new THREE.InstancedMesh(g, m, 160); im.castShadow = true;
    return { im, seeds: Array.from({ length: 160 }, (_, i) => ({ x: ((i * 37) % 100) / 100, z: ((i * 61) % 100) / 100, ax: i % 2, sp: 0.002 + ((i * 13) % 7) * 0.0006, ph: i * 1.7 })) };
  }, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  people.seeds.forEach((s, i) => {
    const along = ((s.ph + f * s.sp * 30) % 9) - 4.5;
    const across = (s.x - 0.5) * 0.5;
    const [x, z] = s.ax ? [along, 0 + across] : [across, along];
    dummy.position.set(x, 0.06, z); dummy.updateMatrix(); people.im.setMatrixAt(i, dummy.matrix);
  });
  people.im.instanceMatrix.needsUpdate = true;
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={1.0} />
      <StudioEnv intensity={0.6} room="room" />
      <hemisphereLight args={["#e8f2ff", "#9aa58f", 0.7]} />
      <directionalLight position={[-5, 9, 5]} intensity={2.6} color="#fff6ea" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-7} shadow-camera-right={7}
        shadow-camera-top={7} shadow-camera-bottom={-7} shadow-bias={-0.0005} shadow-radius={4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30]} /><meshStandardMaterial color="#b7bdb3" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow><planeGeometry args={[9, 9]} /><meshStandardMaterial map={ground} roughness={0.95} /></mesh>
      {/* main tower (behind) + extra blocks for the «city» feel */}
      <Block pos={[0, 0, -3.3]} size={[2.6, 2.6, 1.0]} tex={texMain} />
      <Block pos={[-3.4, 0, -2.6]} size={[1.2, 1.4, 1.2]} tex={texB} />
      <Block pos={[3.5, 0, -2.4]} size={[1.3, 1.9, 1.1]} tex={texA} />
      {stops.map((s, i) => {
        const up = interpolate(f, [s.at - 10, s.at + 4], [0, 1], { ...clamp, easing: ease.back });
        const h = [1.25, 0.95, 0.8][i % 3];
        return (
          <group key={i} position={[s.pos[0], 0, s.pos[1]]}>
            <Block pos={[0, 0, 0]} size={[1.5, h, 1.1]} tex={i === 1 ? texB : texA} />
            {/* rooftop sign: rises + flips up on its cue */}
            <group position={[0, h + 0.05 + 0.25 * up, 0.2]} rotation={[-0.25 * (1 - up), 0, 0]} scale={[up, up, up]}>
              <mesh position={[0, 0.32, 0]} castShadow><planeGeometry args={[1.7, 0.6]} /><meshStandardMaterial map={signs[i]} roughness={0.5} side={THREE.DoubleSide} /></mesh>
              <mesh position={[-0.6, 0.0, -0.01]}><boxGeometry args={[0.04, 0.2, 0.04]} /><meshStandardMaterial color="#8d959e" metalness={0.6} roughness={0.4} /></mesh>
              <mesh position={[0.6, 0.0, -0.01]}><boxGeometry args={[0.04, 0.2, 0.04]} /><meshStandardMaterial color="#8d959e" metalness={0.6} roughness={0.4} /></mesh>
            </group>
          </group>
        );
      })}
      {[[-4, 1.5], [-3.6, 2.4], [4.1, 1.8], [3.3, 2.7], [-1.6, -1.6], [1.7, -1.7], [-4.3, -0.6], [4.4, -0.4], [2.5, 3.4], [-2.6, 3.5]].map((p, i) => <Tree key={i} p={p as [number, number]} />)}
      <primitive object={people.im} />
      <mesh geometry={tube}><meshStandardMaterial color={PERSONA.zhao} emissive={PERSONA.zhao} emissiveIntensity={0.55} roughness={0.4} /></mesh>
      {walker && (
        <group position={[mp.x, 0, mp.z]}>
          <mesh position={[0, 0.17, 0]} castShadow><capsuleGeometry args={[0.07, 0.18, 4, 10]} /><meshStandardMaterial color={PERSONA.zhao} emissive={PERSONA.zhao} emissiveIntensity={0.35} roughness={0.4} /></mesh>
          <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.16, 0.22, 40]} /><meshBasicMaterial color={PERSONA.zhao} transparent opacity={0.85} /></mesh>
        </group>
      )}
    </>
  );
};

export const campusMarker = (stops: CampusStop[], f: number, routeFrom: number, routeTo: number) => {
  const p: THREE.Vector3[] = [new THREE.Vector3(0, 0.04, 3.2)];
  stops.forEach((s) => { const last = p[p.length - 1]; p.push(new THREE.Vector3(last.x, 0.04, s.pos[1] + 0.9)); p.push(new THREE.Vector3(s.pos[0], 0.04, s.pos[1] + 0.9)); });
  const curve = new THREE.CatmullRomCurve3(p, false, "catmullrom", 0.1);
  const v = curve.getPointAt(interpolate(f, [routeFrom, routeTo], [0.001, 1], { ...clamp, easing: ease.inOut }));
  return [v.x, 0.45, v.z] as [number, number, number];
};
