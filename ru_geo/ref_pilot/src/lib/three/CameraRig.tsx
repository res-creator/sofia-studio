import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import * as THREE from "three";

export type Cam = { pos: [number, number, number]; target: [number, number, number]; fov?: number; roll?: number };

// Frame-driven camera (no useFrame): parent computes pos/target from useCurrentFrame().
export const CameraRig: React.FC<Cam & { near?: number; far?: number }> = ({ pos, target, fov = 35, roll = 0, near = 0.05, far = 2000 }) => {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.fov = fov; c.near = near; c.far = far; c.aspect = size.width / size.height;
    c.position.set(...pos);
    c.up.set(Math.sin(roll), Math.cos(roll), 0);
    c.lookAt(...target);
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
  });
  return null;
};

// Same projection outside the canvas, for 2D overlays (callouts, brackets, pills) pinned to 3D points.
export function project(p: [number, number, number], cam: Cam, w = 1920, h = 1080, near = 0.05, far = 2000) {
  const c = new THREE.PerspectiveCamera(cam.fov ?? 35, w / h, near, far);
  c.position.set(...cam.pos);
  const roll = cam.roll ?? 0;
  c.up.set(Math.sin(roll), Math.cos(roll), 0);
  c.lookAt(...cam.target);
  c.updateProjectionMatrix(); c.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(c);
  return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, z: v.z };
}
