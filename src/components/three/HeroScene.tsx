"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo, memo } from "react";
import * as THREE from "three";

// Shared geometry instances — prevents creating duplicate GPU buffers
const crossArmGeo = new THREE.BoxGeometry(3.0, 0.8, 0.8);
const crossArmGeoV = new THREE.BoxGeometry(0.8, 3.0, 0.8);
const crossArmGeoD = new THREE.BoxGeometry(0.8, 0.8, 3.0);
const cylinderGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.8, 16);

// Shared material instances — one per color instead of one per mesh
const materials: Record<string, THREE.MeshStandardMaterial> = {};
function getMaterial(color: string) {
  if (!materials[color]) {
    materials[color] = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.25,
      metalness: 0.6,
    });
  }
  return materials[color];
}

const cylMaterials: Record<string, THREE.MeshStandardMaterial> = {};
function getCylMaterial(color: string) {
  if (!cylMaterials[color]) {
    cylMaterials[color] = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.2,
      metalness: 0.6,
    });
  }
  return cylMaterials[color];
}

// Shape data — defined once, no re-creation
interface ShapeData {
  pos: [number, number, number];
  color: string;
  scale: number;
  rs: number;
  type: "cross" | "cyl";
}

const SHAPES: ShapeData[] = [
  // Blue crosses
  { pos: [-4.5, -1, 2], color: "#3B4BF9", scale: 1.8, rs: 0.003, type: "cross" },
  { pos: [-1.5, 2, 1], color: "#3B4BF9", scale: 1.4, rs: 0.004, type: "cross" },
  { pos: [3, -1.5, 2.5], color: "#3B4BF9", scale: 1.7, rs: 0.002, type: "cross" },
  { pos: [1, 0.5, 3], color: "#3B4BF9", scale: 1.2, rs: 0.005, type: "cross" },
  { pos: [5, 1.5, 0.5], color: "#3B4BF9", scale: 1.5, rs: 0.003, type: "cross" },
  // Gray
  { pos: [-3, 2.5, -0.5], color: "#B8B8C8", scale: 1.5, rs: 0.002, type: "cross" },
  { pos: [4, -2.5, 0], color: "#B8B8C8", scale: 1.2, rs: 0.004, type: "cross" },
  { pos: [-5, 2, 1], color: "#B8B8C8", scale: 2.0, rs: 0.003, type: "cyl" },
  { pos: [2, -2.5, 1.5], color: "#B8B8C8", scale: 1.6, rs: 0.002, type: "cyl" },
  { pos: [5.5, 1, -0.5], color: "#B8B8C8", scale: 1.4, rs: 0.004, type: "cyl" },
  // Mid-gray
  { pos: [0.5, -2, -1.5], color: "#555566", scale: 1.6, rs: 0.002, type: "cross" },
  { pos: [-4, -3, -1], color: "#555566", scale: 1.3, rs: 0.003, type: "cross" },
  { pos: [3.5, 2.5, -1.5], color: "#555566", scale: 1.8, rs: 0.002, type: "cyl" },
  { pos: [-2, -1, -2], color: "#555566", scale: 1.2, rs: 0.003, type: "cyl" },
  { pos: [6, -2, -1.5], color: "#555566", scale: 1.1, rs: 0.004, type: "cross" },
  // Extra fills
  { pos: [-6, -1.5, 1], color: "#3B4BF9", scale: 1.1, rs: 0.005, type: "cyl" },
  { pos: [0.5, 3, -0.5], color: "#3B4BF9", scale: 0.9, rs: 0.004, type: "cyl" },
  { pos: [-2, 3.5, 0.5], color: "#B8B8C8", scale: 0.9, rs: 0.006, type: "cross" },
  { pos: [2, -3.5, 0.5], color: "#3B4BF9", scale: 1.3, rs: 0.003, type: "cross" },
  { pos: [-0.5, -3, 2], color: "#555566", scale: 1.0, rs: 0.004, type: "cyl" },
];

// Single unified Scene — ONE useFrame call rotates ALL objects
function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const shapesRef = useRef<(THREE.Group | THREE.Mesh | null)[]>([]);
  const { viewport } = useThree();
  const smoothMouse = useRef({ x: 0, y: 0 });

  // Store rotation speeds alongside refs
  const rotSpeeds = useMemo(() => SHAPES.map((s) => s.rs), []);

  // Random initial rotations — computed once
  const initialRotations = useMemo(
    () =>
      SHAPES.map(
        () =>
          [
            Math.random() * Math.PI * 2,
            Math.random() * Math.PI * 2,
            Math.random() * Math.PI * 2,
          ] as [number, number, number]
      ),
    []
  );

  // SINGLE useFrame for the entire scene — no per-shape hooks
  useFrame(({ clock, pointer }) => {
    // Mouse smoothing
    const tx = pointer.x * viewport.width * 0.15;
    const ty = pointer.y * viewport.height * 0.15;
    smoothMouse.current.x += (tx - smoothMouse.current.x) * 0.05;
    smoothMouse.current.y += (ty - smoothMouse.current.y) * 0.05;

    // Move root group
    if (groupRef.current) {
      groupRef.current.position.x = smoothMouse.current.x;
      groupRef.current.position.y =
        smoothMouse.current.y + Math.sin(clock.elapsedTime * 0.3) * 0.1;
      groupRef.current.rotation.y =
        smoothMouse.current.x * 0.03 +
        Math.sin(clock.elapsedTime * 0.1) * 0.03;
      groupRef.current.rotation.x = -smoothMouse.current.y * 0.02;
    }

    // Rotate each shape
    for (let i = 0; i < shapesRef.current.length; i++) {
      const obj = shapesRef.current[i];
      if (obj) {
        obj.rotation.x += rotSpeeds[i];
        obj.rotation.y += rotSpeeds[i] * 0.7;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 8, 5]} intensity={2.5} color="#ffffff" />
      <directionalLight
        position={[-5, 3, 8]}
        intensity={1.2}
        color="#8090ff"
      />
      <pointLight
        position={[-3, -2, 6]}
        intensity={1.5}
        color="#3B4BF9"
        distance={20}
      />
      <pointLight
        position={[4, 3, 4]}
        intensity={1.0}
        color="#ffffff"
        distance={15}
      />

      <group ref={groupRef}>
        {SHAPES.map((s, i) => {
          const mat =
            s.type === "cross" ? getMaterial(s.color) : getCylMaterial(s.color);
          if (s.type === "cross") {
            return (
              <group
                key={i}
                ref={(el) => {
                  shapesRef.current[i] = el;
                }}
                position={s.pos}
                scale={s.scale}
                rotation={initialRotations[i]}
              >
                <mesh geometry={crossArmGeo} material={mat} />
                <mesh geometry={crossArmGeoV} material={mat} />
                <mesh geometry={crossArmGeoD} material={mat} />
              </group>
            );
          }
          return (
            <mesh
              key={i}
              ref={(el) => {
                shapesRef.current[i] = el;
              }}
              position={s.pos}
              scale={s.scale}
              rotation={initialRotations[i]}
              geometry={cylinderGeo}
              material={mat}
            />
          );
        })}
      </group>
    </>
  );
}

const MemoScene = memo(Scene);

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
      dpr={[1, 1.5]}
      frameloop="always"
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color("#12122A"));
        gl.shadowMap.enabled = false;
        gl.info.autoReset = true;
      }}
    >
      <MemoScene />
    </Canvas>
  );
}
